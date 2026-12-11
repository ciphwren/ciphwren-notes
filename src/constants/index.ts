// SPDX-FileCopyrightText: © 2019 EteSync Authors
// SPDX-License-Identifier: GPL-3.0-only

export const appName = "Ciphwren Notes";
export const sourceCode = "https://github.com/ciphwren/ciphwren-notes";
export const reportIssue = sourceCode + "/issues";

// The hosted Ciphwren service: its Etebase server is used unless the user sets their own
export const defaultServerUrl = "https://api.ciphwren.com/";
export const website = "https://www.ciphwren.com/";
export const faq = website + "faq";
export const forgotPassword = faq + "#forgot-password";
// Accounts on the hosted server are made in its dashboard (the server refuses signups from apps)
export const signupUrl = "https://app.ciphwren.com/signup";


export const colType = "etebase.md.note";
// Bookmarks: the title is the item's name, the link and the rest are in its meta (see bookmarks.ts)
export const bookmarkColType = "etebase.bookmark";
// All of the types that are synced
export const collectionTypes = [colType, bookmarkColType];
