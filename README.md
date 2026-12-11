<p align="center">
  <img src=".github/banner.png" alt="Ciphwren Notes — private notes and saved links on your own server. App previews show notes, bookmarks, and dark mode." width="100%" />
</p>

<p align="center">
  End-to-end encrypted Markdown notes and bookmarks for Android.<br />
  Works offline. Syncs with the Ciphwren server or an Etebase server you run yourself.
</p>

<p align="center">
  <a href="https://github.com/ciphwren/ciphwren-notes/releases"><strong>Download for Android</strong></a>
  &nbsp;·&nbsp;
  <a href="https://ciphwren.github.io/ciphwren-notes/">Explore the app</a>
  &nbsp;·&nbsp;
  <a href="#getting-started">Getting started</a>
  &nbsp;·&nbsp;
  <a href="#development">Development</a>
</p>

## A place for your notes and links

| Write and organize | Save and find | Keep control |
| --- | --- | --- |
| Markdown notes, notebooks, pinned notes, and search. | Bookmarks with lists and tags, saved from other apps' share menus. | End-to-end encryption, on the Ciphwren server or your own Etebase server. |
| Export notes to a ZIP and import them again. | Tracking parameters such as `utm_source` and `fbclid` are removed from saved links. | Work offline; sync while the app is open. |

<details>
<summary>Explore the app — full-size screenshots</summary>

Select an image to view it at full size.

| Notes | Markdown | Bookmarks |
| :---: | :---: | :---: |
| [![Notes with pinned items](fastlane/metadata/android/en-US/images/phoneScreenshots/1-notes.png)](fastlane/metadata/android/en-US/images/phoneScreenshots/1-notes.png) | [![A Markdown note with a checklist](fastlane/metadata/android/en-US/images/phoneScreenshots/2-note.png)](fastlane/metadata/android/en-US/images/phoneScreenshots/2-note.png) | [![Bookmarks organized with lists and tags](fastlane/metadata/android/en-US/images/phoneScreenshots/4-bookmarks.png)](fastlane/metadata/android/en-US/images/phoneScreenshots/4-bookmarks.png) |

| Editor | Save a link | Dark mode |
| :---: | :---: | :---: |
| [![Editing a Markdown note](fastlane/metadata/android/en-US/images/phoneScreenshots/3-editor.png)](fastlane/metadata/android/en-US/images/phoneScreenshots/3-editor.png) | [![Saving a link shared from another app](fastlane/metadata/android/en-US/images/phoneScreenshots/5-save-a-link.png)](fastlane/metadata/android/en-US/images/phoneScreenshots/5-save-a-link.png) | [![Notes in dark mode](fastlane/metadata/android/en-US/images/phoneScreenshots/6-dark-mode.png)](fastlane/metadata/android/en-US/images/phoneScreenshots/6-dark-mode.png) |

</details>

## Getting started

Ciphwren Notes signs in to the Ciphwren server (`https://api.ciphwren.com/`) unless you set your own. [Create an account](https://app.ciphwren.com/signup) there, or run your own [Etebase server](https://github.com/etesync/server) (see [self-hosting](https://www.ciphwren.com/self-host)). More help: [ciphwren.com](https://www.ciphwren.com/) and its [FAQ](https://www.ciphwren.com/faq).

1. Download an APK from the [releases page](https://github.com/ciphwren/ciphwren-notes/releases).
2. Install it on your Android device. Sign in with your username and password. On your own server? Open **Advanced settings** on the login screen first and enter your **Server URL**.
3. Create a note or save a link from another app's share menu. Keep the app open to sync your changes.

| Your device | APK |
| --- | --- |
| 64-bit Android phones (nearly all devices) | `ciphwren-notes-X.Y.Z.apk` |
| Older 32-bit Android phones | `ciphwren-notes-X.Y.Z-armeabi-v7a.apk` |

Each APK has a corresponding `.sha256` file in the release.

### Moving from EteSync Notes

Ciphwren Notes uses `com.ciphwren.notes`, a separate app ID from EteSync Notes (`com.etesync.notes`). It installs alongside the old app rather than updating it.

Sync the old app first, install Ciphwren Notes, and sign in. Check that your notes have synced before uninstalling the old app.

## Development

Built with [Expo](https://expo.dev) and React Native. Install **Node.js 24**, **JDK 17**, and the **Android SDK**, and set `ANDROID_HOME`.

```sh
npm install
npx tsc --noEmit
npm run lint
npm run android
```

`npm run android` builds, installs, and starts the app on a device or emulator.

<details>
<summary>Release builds</summary>

Build a release APK:

```sh
cd android
./gradlew assembleRelease
```

Without a release key, this build uses the debug key and is for testing only. See [`android/app/build.gradle`](android/app/build.gradle) for signing configuration. Published releases are built by the release workflow when a `vX.Y.Z` tag is pushed.

</details>

## Origins and license

Ciphwren Notes is a fork of [EteSync Notes](https://github.com/etesync/etesync-notes), an app created by the EteSync authors. Ciphwren Notes is not affiliated with, endorsed by, or supported by EteSync.

The original project's history and authorship are preserved, followed by this fork's changes. Like the original, Ciphwren Notes is licensed under [GPL-3.0](LICENSES/GPL-3.0-only).
