# Changelog

## [3.0.2] - 2026-12-11

### Added

- Deal total (quantity × unit price) on each purchase/sale row and a live total preview when adding a position.
- Yandex interstitial after a successful purchase/sale save (unit `R-M-18836160-2`, 120s cooldown + soft preload).
- `withYandexAdsMaven` (maven.yandex.net) and `withOptionalHardwareFeatures` (portrait/wifi optional).
- Android R8 minify + resource shrink via `expo-build-properties`.

### Changed

- Bumped `yandex-mobile-ads` to `@latest` (8.7.0); removed obsolete 7.16.0 patch.
- Banner uses SDK 8 plain `adRequest={{ adUnitId }}` (no AdRequest double-wrap).

## [3.0.1] - 2025-03-02

### Added

- Yandex Mobile Ads banner at the bottom of the app (ad unit ID: R-M-18836160-1). The banner is placed above the system navigation/gesture area so it does not overlap system buttons.

### Changed

- EAS Build: enabled automatic `versionCode` increment for Android production builds (remote app version source).

### Technical

- Added `yandex-mobile-ads` and `@react-native-community/netinfo` dependencies.
- Applied patch for `yandex-mobile-ads` (7.16.0) for production builds compatibility.
