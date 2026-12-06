import type { WebContents } from 'electron';
import { isSheetCreationRequest } from '../shared/sheet-creation-contract';
import type { Logger } from '../shared/logging-contract';
import type { SheetCreationWorkflow } from './sheet-creation-workflow';
import { createTrustedHandler } from './trusted-frame';
import { createMainWorkflowLog } from './workflow-log';

/**
 * Restrict sheet creation to the application window's trusted document.
 * @param getOwner Supplies the current application's web contents.
 * @param trustedDocument Exact URL of the application document.
 * @param workflow Main-process creation operations.
 * @param logger Shared logger for rejected bridge requests.
 * @returns Handlers for listing template choices and creating sheets.
 */
export function createSheetCreationHandlers(
  getOwner: () => WebContents | undefined,
  trustedDocument: string,
  workflow: SheetCreationWorkflow,
  logger: Logger,
) {
  const log = createMainWorkflowLog(logger, 'instance.create');
  const message = 'The sheet creation request could not be completed.';

  return {
    // Listing options requires no renderer-supplied parameters.
    handleGetSheetCreationOptions: createTrustedHandler({
      getOwner,
      trustedDocument,
      log,
      arity: 0,
      dispatch: () => ({ ok: true as const, options: workflow.getSheetCreationOptions() }),
    }),

    // Validate the closed payload before handing it to the workflow.
    handleCreateCharacterSheet: createTrustedHandler({
      getOwner,
      trustedDocument,
      log,
      isRequest: isSheetCreationRequest,
      dispatch: (request) => workflow.createCharacterSheet(request),
      failureFields: { message },
    }),
  };
}
