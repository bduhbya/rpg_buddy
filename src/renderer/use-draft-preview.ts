import { useEffect, useState } from 'react';
import type { RefObject } from 'react';
import type { Instance } from '../domain/definitions/document-models';
import type { SheetEditHandle, SheetEditPreviewRequest } from '../shared/sheet-editing-contract';
import type { SheetDraft } from './sheet-edit-controls';

/**
 * Ask the main process whether pending drafts would change the sheet.
 * Invalid or unavailable previews count as changes so the ordinary edit workflow reports them.
 * @param handle The sheet's current edit revision.
 * @param drafts Pending drafts keyed by control.
 * @returns True when applying the drafts would change the sheet or the answer is unknown.
 */
export async function previewDrafts(
  handle: SheetEditHandle,
  drafts: ReadonlyMap<string, SheetDraft>,
): Promise<boolean> {
  const operations: SheetEditPreviewRequest['operations'] = [];
  for (const { operation } of drafts.values()) {
    if (!operation || operation[0] === 'discard-changes') return true;
    operations.push(operation);
  }
  try {
    const result = await window.rpgBuddy.previewSheetEdits({ ...handle, operations });
    return !result.ok || result.hasChanges;
  } catch {
    return true;
  }
}

/** The inputs a preview answer belongs to. */
interface DraftPreviewState {
  editing: boolean;
  busy: boolean;
  drafts: ReadonlyMap<string, SheetDraft>;
  sheet: Instance;
  handle: RefObject<SheetEditHandle | undefined>;
}

/**
 * Keep a preview of whether the current drafts change the current sheet.
 * A preview runs while editing and idle; late replies for older drafts or revisions are ignored.
 * @param state Edit mode, activity, drafts, sheet and the current edit revision.
 * @returns The current answer, undefined until known, and a way to record an answer directly.
 */
export function useDraftPreview({ editing, busy, drafts, sheet, handle }: DraftPreviewState) {
  const [preview, setPreview] = useState<{
    drafts: ReadonlyMap<string, SheetDraft>;
    sheet: Instance;
    hasChanges: boolean;
  }>();
  const pendingChanges =
    preview?.drafts === drafts && preview.sheet === sheet ? preview.hasChanges : undefined;

  // Ignore late replies after a draft or authoritative revision changes.
  useEffect(() => {
    if (!editing || busy || !drafts.size || !handle.current) return;
    let current = true;
    const revision = handle.current;
    queueMicrotask(async () => {
      if (!current) return;
      const hasChanges = await previewDrafts(revision, drafts);
      if (current) setPreview({ drafts, sheet, hasChanges });
    });
    return () => {
      current = false;
    };
  }, [busy, drafts, editing, sheet, handle]);

  return { pendingChanges, recordPreview: setPreview };
}
