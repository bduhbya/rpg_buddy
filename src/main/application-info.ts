import { createTrustedHandler } from './trusted-frame';
import type { WebContents } from 'electron';
import { isApplicationInfoRequest } from '../shared/application-info';
import type { ApplicationInfo, ApplicationInfoResult } from '../shared/application-info';
import { noopLogger } from '../shared/logging-contract';
import type { Logger } from '../shared/logging-contract';
import { createMainWorkflowLog } from './workflow-log';

/**
 * Serve application metadata only to the trusted renderer.
 * @param getOwner Supplies the window that owns the application bridge.
 * @param trustedDocument The exact URL of the trusted renderer document.
 * @param getInfo Supplies the application and runtime versions.
 * @param logger Shared logger for bounded IPC failure reports.
 * @returns A handler that returns application metadata or a typed failure.
 */
export function createApplicationInfoHandler(
  getOwner: () => WebContents | undefined,
  trustedDocument: string,
  getInfo: () => ApplicationInfo,
  logger: Logger = noopLogger,
) {
  const log = createMainWorkflowLog(logger, 'application.info');

  return createTrustedHandler({
    getOwner,
    trustedDocument,
    log,
    isRequest: isApplicationInfoRequest,
    dispatch: (): ApplicationInfoResult => ({ ok: true, info: getInfo() }),
    dispatchFailureStep: 'request.dispatch',
    guardAuthorization: true,
  });
}
