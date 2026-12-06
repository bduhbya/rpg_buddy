import { useEffect, useState } from 'react';
import type { RefObject } from 'react';
import type { SheetEditHandle } from '../shared/sheet-editing-contract';
import type { SheetSaveDestination, SheetSavingResult } from '../shared/sheet-saving-contract';

/**
 * Join diagnostic messages into one sentence sequence for display.
 * @param diagnostics Diagnostics whose messages are shown in order.
 * @returns The messages separated by spaces.
 */
export function diagnosticMessages(diagnostics: readonly { message: string }[]): string {
  return diagnostics.map(({ message }) => message).join(' ');
}

/**
 * Give the user a next step for bridge failures and preserve actionable persistence diagnostics.
 * @param result A failed save or listing reply.
 * @returns The message to show beside the save controls.
 */
export function saveFailure(result: Extract<SheetSavingResult, { ok: false }>): string {
  if (result.diagnostics?.length) return diagnosticMessages(result.diagnostics);
  switch (result.code) {
    case 'STALE_SHEET':
      return 'This sheet is no longer available for saving. Return to the main page and open or create it again.';
    case 'INVALID_DESTINATION':
      return 'That save location is no longer available. Choose a current library location and retry.';
    case 'BUSY':
      return 'Another save is in progress. Wait for it to finish, then retry.';
    default:
      return 'The save service is unavailable. Try again.';
  }
}

/**
 * List the library locations a sheet can be saved to, with retry and the chosen location.
 * Listing starts on mount and on each reload, using the latest edit revision and ignoring
 * replies that arrive after a newer request.
 * @param handle The sheet's current edit revision, or undefined for a read-only sheet.
 * @returns The locations, the chosen ID, listing progress and issue, the saved flag and reload.
 */
export function useSaveDestinations(handle: RefObject<SheetEditHandle | undefined>) {
  const [destinations, setDestinations] = useState<SheetSaveDestination[]>([]);
  const [destinationId, setDestinationId] = useState('');
  const [listing, setListing] = useState(Boolean(handle.current));
  const [destinationIssue, setDestinationIssue] = useState('');
  const [destinationAttempt, setDestinationAttempt] = useState(0);
  const [hasSaved, setHasSaved] = useState(false);

  // Refresh choices on entry and retry, using the latest revision and ignoring obsolete replies.
  useEffect(() => {
    let active = true;
    queueMicrotask(async () => {
      if (!active || !handle.current) return;
      try {
        const result = await window.rpgBuddy.sheetSaving({ ...handle.current, action: 'list' });
        if (!active) return;
        if (result.ok && result.action === 'list' && result.destinations.length) {
          setDestinations(result.destinations);
          setHasSaved(result.hasSaved);
          setDestinationId(result.destinations[0].id);
        } else {
          setDestinationIssue(result.ok ? 'No save locations are available.' : saveFailure(result));
        }
      } catch {
        if (active) setDestinationIssue('Save locations could not be loaded. Try again.');
      } finally {
        if (active) setListing(false);
      }
    });
    return () => {
      active = false;
    };
  }, [destinationAttempt, handle]);

  // Retry location discovery after transport failure or a destination change.
  function reloadDestinations() {
    setDestinations([]);
    setDestinationId('');
    setDestinationIssue('');
    setListing(true);
    setDestinationAttempt((attempt) => attempt + 1);
  }

  return {
    destinations,
    destinationId,
    setDestinationId,
    listing,
    destinationIssue,
    hasSaved,
    setHasSaved,
    reloadDestinations,
  };
}
