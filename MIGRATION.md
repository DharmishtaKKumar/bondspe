# IndexFundSahiHai Mobile RN → TP Migration Guide

## Overview

This project is a template migration of `Desktop/evo/IndexFundSahiHai-mobile-rn` into a fresh, stable React Native setup.

- **Source project:** `Desktop/evo/IndexFundSahiHai-mobile-rn`
- **New project:** `Desktop/evo/upgrade-rn/TP`
- **React Native version:** 0.81.2
- **React version:** 19.1.0
- **Node requirement:** >=20

## What was done

1. Initialized a new stable React Native 0.81.2 project.
2. Copied the `/App` folder from `IndexFundSahiHai-mobile-rn` into this project.
3. Installed compatible dependencies (78 active packages).
4. Commented out packages and their usages that do not yet support RN 0.81.2.

## Commented-out packages

### 1. `@react-native-firebase/app`

**Not installed in package.json.**

| File | What's commented |
|------|-----------------|
| `App/Navigator/router.js` (line 20) | `import firebase from '@react-native-firebase/app'` |
| `App/Navigator/router.js` (lines 741-744) | Firebase initialization logic (`firebase.initializeApp(credentials)`) |

Firebase credentials for Android & iOS are still defined in `App/Config/config.js` but unused.

### 2. `@react-native-firebase/dynamic-links`

**Not installed in package.json.**

| File | What's commented |
|------|-----------------|
| `App/Src/Containers/Others/invite-friends.js` (line 13) | `import dynamicLinks from '@react-native-firebase/dynamic-links'` |
| `App/Src/Containers/Others/invite-friends.js` (lines 129-137) | `dynamicLinks().buildShortLink(...)` call in `_getLink()` |

Dynamic linking config exists in `App/Config/config.js` (`DYNAMIC_LINKING` object, domain: `https://renna.page.link`). The invite flow currently falls back to React Native Share without a dynamic link.

### 3. `expo-local-authentication`

**Not installed in package.json.**

| File | Lines | Impact |
|------|-------|--------|
| `App/Src/Containers/Auth/login-preference.js` | 15, 51-53, 61-66 | Biometric toggle disabled |
| `App/Src/Containers/Auth/create-zappit-pin.js` | 16, 64-66, 74-79 | Biometric setup during PIN creation disabled |
| `App/Src/Containers/Home/unlock.js` | 16, 104-106, 125-130 | Biometric unlock disabled |
| `App/Src/Containers/Others/app-settings.js` | 16, 58-61, 116-121 | Biometric toggle in settings disabled |

UI elements (toggle switches) for biometric features still render but are non-functional.

### 4. Other commented packages (pre-existing)

| Package | File | Notes |
|---------|------|-------|
| `react-native-code-push` | `App/Navigator/router.js` (line 22) | OTA updates disabled |
| `react-native-vpn-detect` | `App/Navigator/router.js` (line 28) | VPN detection disabled |

## Project structure

```
TP/
├── App/
│   ├── Assets/          # Images, fonts, icomoon icons
│   ├── Config/          # API endpoints, Firebase creds, OneSignal config
│   ├── Context/         # React Context providers
│   ├── Helper/          # Utility functions
│   ├── Locales/i18n/    # Translations (ar, bn, en, hi, ml, tl, ur)
│   ├── Navigator/       # Navigation config & main router (router.js ~1048 lines)
│   ├── Services/        # API service layer
│   ├── Store/           # MobX state management
│   ├── Theme/           # Styling, constants, colors
│   ├── Validators/      # Input validation
│   └── Src/
│       ├── Components/  # Reusable UI (Cards, Button, TextInput, Toast, Modal, Header)
│       └── Containers/  # Screens by feature
│           ├── Auth/    # Login, OTP, PIN, personal/address details
│           ├── Home/    # Dashboard, transactions, wallet
│           ├── Send/    # Money transfer
│           ├── Request/ # Money requests
│           ├── Profile/ # User profile, QR code
│           └── Others/  # Settings, cards, notifications, wallet mgmt
├── android/
├── ios/
├── index.js             # Entry point → App/Navigator/router
├── App.tsx              # Placeholder component
├── package.json
└── app.json             # Sentry Expo plugin configured
```

## Key files

- **Entry point:** `index.js` → registers `App/Navigator/router`
- **Main router:** `App/Navigator/router.js` (~1048 lines)
- **Config:** `App/Config/config.js` (API URLs, Firebase creds, OneSignal, Sentry)
- **State management:** MobX (`App/Store/`)
- **~231 JS files** in the App folder

## Active integrations

- **Navigation:** @react-navigation/* (6 packages)
- **State:** mobx, mobx-react
- **Monitoring:** @sentry/react-native, @datadog/mobile-react-native
- **Push notifications:** react-native-onesignal
- **Camera:** react-native-vision-camera, react-native-image-crop-picker
- **Security:** react-native-encrypted-storage, jail-monkey
- **Permissions:** react-native-permissions
- **Config:** react-native-config
- **i18n:** i18n-js

## Next steps / TODO

- [ ] Find RN 0.81.2-compatible replacements for commented-out packages
  - [ ] `@react-native-firebase/app` — check latest firebase SDK compatibility
  - [ ] `@react-native-firebase/dynamic-links` — deprecated by Google; migrate to App Links / Universal Links or Firebase alternative
  - [ ] `expo-local-authentication` — consider `react-native-biometrics` or `expo-local-authentication` with latest Expo modules
- [ ] Re-enable biometric authentication across 4 screens once replacement is integrated
- [ ] Re-enable Firebase initialization in router.js
- [ ] Restore dynamic link generation in invite-friends flow (or remove if not needed)
- [ ] Verify all existing dependencies build and run on both iOS and Android
- [ ] Run full app smoke test
