import type { IpcMainInvokeEvent, WebContents } from 'electron';
import type { createMainWorkflowLog } from './workflow-log';

type MainWorkflowLog = ReturnType<typeof createMainWorkflowLog>;

/**
 * Check that an IPC request came from the application's trusted top-level document.
 * @param event Electron IPC event.
 * @param owner Current application window's web contents.
 * @param trustedDocument The exact URL the owner and its main frame must both use.
 * @returns Whether the owner exists and the sender is its trusted main frame.
 */
export function isTrustedMainFrame(
  event: IpcMainInvokeEvent,
  owner: WebContents | undefined,
  trustedDocument: string,
): owner is WebContents {
  if (!owner || owner.isDestroyed() || event.sender !== owner) return false;
  const frame = event.senderFrame;
  return (
    !!frame &&
    frame === owner.mainFrame &&
    frame.url === trustedDocument &&
    owner.getURL() === trustedDocument
  );
}

/** The failure every trusted handler returns for a rejected sender, request or dispatch. */
export type TrustedHandlerFailure = {
  ok: false;
  code: 'FORBIDDEN' | 'INVALID_REQUEST' | 'UNAVAILABLE';
};

/** Options for one trusted IPC handler. */
export interface TrustedHandlerOptions<Request, Result> {
  /** Supplies the current application window's web contents on every request. */
  getOwner: () => WebContents | undefined;
  /** The exact URL of the trusted application document. */
  trustedDocument: string;
  /** Workflow log that records rejected and failed requests. */
  log: Pick<MainWorkflowLog, 'ipcFailure'>;
  /** Number of renderer arguments the channel accepts; one by default. */
  arity?: 0 | 1;
  /** Payload guard for a one-argument channel. */
  isRequest?: (value: unknown) => value is Request;
  /** Run the validated request for the authorized owner. */
  dispatch: (request: Request, owner: WebContents) => Result;
  /** When set, a thrown or rejected dispatch returns UNAVAILABLE recorded at this step. */
  dispatchFailureStep?: string;
  /** Also return UNAVAILABLE when authorization or payload validation throws. */
  guardAuthorization?: boolean;
  /** Extra properties added to every failure this helper returns. */
  failureFields?: Record<string, unknown>;
}

/**
 * Create an IPC handler that authorizes the sender, then validates the payload, then dispatches.
 * Rejections are logged and returned as typed failures; a sync dispatch stays synchronous.
 * @param options The trust source, payload guard, dispatch and failure handling for the channel.
 * @returns A handler suitable for ipcMain.handle.
 */
export function createTrustedHandler<Request, Result>(
  options: TrustedHandlerOptions<Request, Result>,
): (event: IpcMainInvokeEvent, ...args: unknown[]) => Result | TrustedHandlerFailure {
  const { log, arity = 1, failureFields } = options;

  // Log a failure once and add any channel-specific fields.
  function reject(code: TrustedHandlerFailure['code'], step: string, error?: unknown) {
    const failure = log.ipcFailure(code, step, error);
    return (
      failureFields === undefined ? failure : { ...failure, ...failureFields }
    ) as TrustedHandlerFailure;
  }

  // Convert a thrown error or rejected promise from the guarded call into UNAVAILABLE.
  function guarded<T>(step: string, call: () => T): T | TrustedHandlerFailure {
    try {
      const result = call();
      if (result instanceof Promise)
        return result.catch((error: unknown) => reject('UNAVAILABLE', step, error)) as T;
      return result;
    } catch (error) {
      return reject('UNAVAILABLE', step, error);
    }
  }

  // Check the owner on every request so a replaced window loses access.
  function authorizeAndDispatch(event: IpcMainInvokeEvent, args: unknown[]) {
    const owner = options.getOwner();
    if (!isTrustedMainFrame(event, owner, options.trustedDocument))
      return reject('FORBIDDEN', 'sender.authorize');
    if (args.length !== arity || (arity === 1 && !options.isRequest?.(args[0])))
      return reject('INVALID_REQUEST', 'payload.validate');
    const dispatch = () => options.dispatch(args[0] as Request, owner);
    return options.dispatchFailureStep === undefined || options.guardAuthorization
      ? dispatch()
      : guarded(options.dispatchFailureStep, dispatch);
  }

  return (event, ...args) =>
    options.guardAuthorization && options.dispatchFailureStep !== undefined
      ? guarded(options.dispatchFailureStep, () => authorizeAndDispatch(event, args))
      : authorizeAndDispatch(event, args);
}
