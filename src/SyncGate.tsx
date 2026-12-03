// SPDX-FileCopyrightText: © 2019 EteSync Authors
// SPDX-License-Identifier: GPL-3.0-only

import { useSelector } from "react-redux";

import { useCredentials } from "./credentials";

import LoadingIndicator from "./widgets/LoadingIndicator";

import { StoreState } from "./store";

// Only blocks until the first sync after login has finished. After that the locally
// stored data is always shown, and syncing happens in the background.
export function useSyncGate() {
  const etebase = useCredentials();
  const syncCount = useSelector((state: StoreState) => state.syncCount);
  const syncStatus = useSelector((state: StoreState) => state.syncStatus);
  const hasSynced = useSelector((state: StoreState) => !!state.sync.lastSync || (state.sync.general?.stoken !== undefined));

  if (!etebase || ((syncCount > 0) && !hasSynced)) {
    return (<LoadingIndicator status={syncStatus} />);
  }

  return null;
}

// The icon and label of the sync buttons: whether there are notes and notebooks with local changes
// that were not pushed to the server yet, and whether the server doesn't take them (e.g. the
// account's subscription ended)
export function useSyncButtonLook() {
  const pendingCount = useSelector((state: StoreState) => state.sync.items.reduce((count, items) => count + items.size, state.sync.pendingCollections.size));
  const writesRefused = useSelector((state: StoreState) => state.writesRefused);
  if (writesRefused) {
    return { icon: "cloud-alert-outline", label: `Sync (the server doesn't accept changes: ${writesRefused})` };
  } else if (pendingCount > 0) {
    return { icon: "cloud-upload-outline", label: `Sync (${pendingCount} not uploaded yet)` };
  }
  return { icon: "sync", label: "Sync" };
}
