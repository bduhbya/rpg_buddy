import { expect, test } from 'vitest';
import type { Instance } from '../../../src/domain/definitions/document-models';
import { checkInstanceTemplate } from '../../../src/domain/instances/check-instance-template';
import { loadFixtures } from './fixtures';

const document = 'saved-sheet.json';

test.each(['character', 'monster'] as const)(
  'accepts the authored %s sheet without evaluating its recorded results',
  (role) => {
    const fixtures = loadFixtures();
    const sheet = fixtures[role];
    sheet.derived.toughnessBonus = 91.5;
    expect(checkInstanceTemplate(sheet, fixtures.template, document)).toEqual({
      success: true,
      value: sheet,
    });
  },
);

test.each([
  {
    name: 'an editable field absent from the template',
    edit: (sheet: Instance) => {
      sheet.values.extra = 3;
    },
    pointer: '/values/extra',
    code: 'UNKNOWN_FIELD',
  },
  {
    name: 'a missing editable field',
    edit: (sheet: Instance) => {
      delete sheet.values.agility;
    },
    pointer: '/values/agility',
    code: 'MISSING_FIELD',
  },
  {
    name: 'a derived field absent from the template',
    edit: (sheet: Instance) => {
      sheet.derived.otherBonus = 1;
    },
    pointer: '/derived/otherBonus',
    code: 'UNKNOWN_FIELD',
  },
  {
    name: 'a missing derived field',
    edit: (sheet: Instance) => {
      delete sheet.derived.halfMove;
    },
    pointer: '/derived/halfMove',
    code: 'MISSING_FIELD',
  },
])('rejects $name', ({ edit, pointer, code }) => {
  const { character, template } = loadFixtures();
  edit(character);
  expect(checkInstanceTemplate(character, template, document)).toEqual({
    success: false,
    diagnostics: [expect.objectContaining({ document, pointer, code })],
  });
});
