/**
 * Checks that every relative link in the repository's Markdown files resolves.
 *
 * Usage: `node scripts/check-markdown-links.mjs` from any folder in the repository.
 * It reads tracked and untracked, non-ignored Markdown files listed by Git, checks each
 * relative link target exists, and checks heading anchors in Markdown targets. External
 * URLs are not checked. It exits with status 1 and lists each broken link by file and line.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

/** Matches an inline link or image target: `](target)` or `](target "title")`. */
const INLINE_LINK_TARGET = /\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g;
/** Matches a reference-style link definition such as `[label]: target`. */
const REFERENCE_DEFINITION = /^\s{0,3}\[[^\]]+\]:\s*<?(\S+?)>?(?:\s+.*)?$/;
/** Matches the opening or closing fence of a fenced code block. */
const CODE_FENCE = /^\s{0,3}(```|~~~)/;
/** Matches an inline code span, removed before links are read. */
const INLINE_CODE = /`+[^`]*`+/g;
/** Matches an ATX heading and captures its text. */
const ATX_HEADING = /^\s{0,3}#{1,6}\s+(.*?)\s*#*\s*$/;
/** Matches an explicit HTML anchor such as `<a id="name">`. */
const HTML_ANCHOR = /<a\s+(?:id|name)="([^"]+)"/g;
/** Matches a URL scheme such as `https:` or `mailto:`, marking a non-relative link. */
const URL_SCHEME = /^[a-z][a-z0-9+.-]*:/i;
/** Matches an inline Markdown link inside heading text, keeping its label. */
const HEADING_LINK = /!?\[([^\]]*)\]\([^)]*\)/g;
/** Matches code and emphasis markers removed from heading text. */
const HEADING_FORMATTING = /[`*]/g;
/** Matches a line break in either line-ending style. */
const LINE_BREAK = /\r?\n/;
/** Matches characters GitHub drops when it builds a heading slug. */
const SLUG_DROPPED_CHARACTERS = /[^\p{L}\p{M}\p{N}\p{Pc} -]/gu;
/** Matches the space characters GitHub turns into hyphens in a heading slug. */
const SLUG_SPACE = / /g;

/**
 * Lists the repository's Markdown files that Git tracks or would track.
 *
 * @param {string} root - Repository root folder.
 * @returns {string[]} Repository-relative paths with forward slashes.
 */
export function listMarkdownFiles(root) {
  const output = execFileSync(
    'git',
    ['ls-files', '--cached', '--others', '--exclude-standard', '--', '*.md'],
    { cwd: root, encoding: 'utf8' },
  );
  // A tracked file deleted in the working tree is still listed by --cached.
  return output.split('\n').filter((file) => file !== '' && existsSync(path.join(root, file)));
}

/**
 * Builds the anchor GitHub generates for a heading.
 *
 * @param {string} heading - Heading text as written in Markdown.
 * @returns {string} Lowercase slug without a duplicate-number suffix.
 */
export function headingSlug(heading) {
  return heading
    .replace(HEADING_LINK, '$1')
    .replace(HEADING_FORMATTING, '')
    .toLowerCase()
    .replace(SLUG_DROPPED_CHARACTERS, '')
    .replace(SLUG_SPACE, '-');
}

/**
 * Yields the lines of a Markdown document that are outside fenced code blocks.
 *
 * @param {string} text - Markdown document text.
 * @returns {Generator<{ line: string, lineNumber: number }>} Prose lines with 1-based numbers.
 */
function* proseLines(text) {
  let inFence = false;
  const lines = text.split(/\r?\n/);
  for (let index = 0; index < lines.length; index += 1) {
    if (CODE_FENCE.test(lines[index])) {
      inFence = !inFence;
      continue;
    }
    if (!inFence) {
      yield { line: lines[index], lineNumber: index + 1 };
    }
  }
}

/**
 * Collects the anchors a Markdown document offers: heading slugs and explicit HTML anchors.
 *
 * @param {string} text - Markdown document text.
 * @returns {Set<string>} Anchors, including `-1`, `-2` suffixes for repeated headings.
 */
export function documentAnchors(text) {
  const anchors = new Set();
  const seen = new Map();
  for (const { line } of proseLines(text)) {
    for (const match of line.matchAll(HTML_ANCHOR)) {
      anchors.add(match[1]);
    }
    const heading = ATX_HEADING.exec(line);
    if (heading === null) {
      continue;
    }
    // GitHub numbers repeated headings: name, name-1, name-2.
    const slug = headingSlug(heading[1]);
    const count = seen.get(slug) ?? 0;
    anchors.add(count === 0 ? slug : `${slug}-${count}`);
    seen.set(slug, count + 1);
  }
  return anchors;
}

/**
 * Extracts link targets from a Markdown document, skipping code blocks and code spans.
 *
 * @param {string} text - Markdown document text.
 * @returns {{ target: string, lineNumber: number }[]} Raw link targets with 1-based lines.
 */
export function extractLinks(text) {
  const links = [];
  for (const { line, lineNumber } of proseLines(text)) {
    const prose = line.replace(INLINE_CODE, '');
    for (const match of prose.matchAll(INLINE_LINK_TARGET)) {
      links.push({ target: match[1], lineNumber });
    }
    const definition = REFERENCE_DEFINITION.exec(prose);
    if (definition !== null) {
      links.push({ target: definition[1], lineNumber });
    }
  }
  return links;
}

/**
 * Checks one link target relative to the Markdown file that contains it.
 *
 * @param {string} root - Repository root folder.
 * @param {string} file - Repository-relative path of the containing file.
 * @param {string} target - Raw link target.
 * @param {(file: string) => Set<string>} anchorsOf - Returns the anchors of a Markdown file.
 * @returns {string | undefined} The reason the link is broken, or undefined when it resolves.
 */
export function checkLink(root, file, target, anchorsOf) {
  if (URL_SCHEME.test(target) || target.startsWith('//')) {
    return undefined;
  }
  const hashIndex = target.indexOf('#');
  const targetPath = decodeURI(hashIndex === -1 ? target : target.slice(0, hashIndex));
  const anchor = hashIndex === -1 ? '' : decodeURIComponent(target.slice(hashIndex + 1));

  // An empty path is an anchor in the same file; a leading slash is repository-relative.
  const resolved =
    targetPath === ''
      ? path.join(root, file)
      : targetPath.startsWith('/')
        ? path.join(root, targetPath)
        : path.join(root, path.dirname(file), targetPath);
  if (!existsSync(resolved)) {
    return 'target not found';
  }
  // Anchors are checked only for Markdown files; code-file line anchors are left alone.
  if (anchor !== '' && statSync(resolved).isFile() && resolved.endsWith('.md')) {
    const relative = path.relative(root, resolved).split(path.sep).join('/');
    if (!anchorsOf(relative).has(anchor)) {
      return `anchor #${anchor} not found`;
    }
  }
  return undefined;
}

/**
 * Checks every Markdown file in the repository and reports broken links.
 *
 * @param {string} root - Repository root folder.
 * @returns {string[]} One message per broken link, as `file:line target (reason)`.
 */
export function findBrokenLinks(root) {
  const anchorCache = new Map();
  const anchorsOf = (file) => {
    if (!anchorCache.has(file)) {
      anchorCache.set(file, documentAnchors(readFileSync(path.join(root, file), 'utf8')));
    }
    return anchorCache.get(file);
  };

  const problems = [];
  for (const file of listMarkdownFiles(root)) {
    const text = readFileSync(path.join(root, file), 'utf8');
    for (const { target, lineNumber } of extractLinks(text)) {
      const reason = checkLink(root, file, target, anchorsOf);
      if (reason !== undefined) {
        problems.push(`${file}:${lineNumber} ${target} (${reason})`);
      }
    }
  }
  return problems;
}

/** Runs the check from the command line and sets the exit status. */
function main() {
  const root = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
  const problems = findBrokenLinks(root);
  for (const problem of problems) {
    console.error(problem);
  }
  if (problems.length > 0) {
    console.error(`${problems.length} broken Markdown link(s).`);
    process.exitCode = 1;
    return;
  }
  console.log('All relative Markdown links resolve.');
}

if (process.argv[1] !== undefined && path.resolve(process.argv[1]) === import.meta.filename) {
  main();
}
