# Empire of War

Empire of War is a cross-platform strategy game project built with Expo, React Native, and TypeScript. The application is currently in an early development stage: navigation and the initial world interface are being assembled, while gameplay systems are still under construction.

## Current status

- Expo Router navigation and landscape-oriented screens.
- Initial home, chapter, and Litonia world screens.
- Reusable layout components and animated interface elements.
- Early folder structure for continent, territory, construction, entity, and economy systems.

Features represented by placeholder files or components are not necessarily implemented yet.

## Tech stack

- [Expo](https://expo.dev/) and [React Native](https://reactnative.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [TypeScript](https://www.typescriptlang.org/)
- [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)
- [Expo Symbols](https://docs.expo.dev/versions/latest/sdk/symbols/)

## Requirements

- Node.js (use an active LTS release)
- npm
- Android Studio / Android SDK for local Android builds, or Xcode for local iOS builds
- Expo Go or a development build, depending on the native modules being used

## Getting started

Clone the repository and install dependencies:

```bash
git clone https://github.com/User82bit/Empire-of-War.git
cd Empire-of-War
npm ci
```

Start the Expo development server:

```bash
npx expo start
```

You can also start a platform-specific development session:

```bash
npm run android
npm run ios
npm run web
```

Some native modules and platform-specific behavior require a development build rather than Expo Go.

## Quality checks

Run the same checks used by the GitHub Actions workflow:

```bash
npx tsc --noEmit
npm run lint
```

The CI workflow runs on pushes and pull requests targeting `main`. It installs the locked dependencies with `npm ci`, then runs TypeScript type-checking and Expo lint.

## Project structure

The application code is under `src/`:

| Path | Responsibility |
| --- | --- |
| `src/app/` | Expo Router route definitions and navigation layouts |
| `src/components/` | Reusable interface components |
| `src/continents/` | World- or continent-specific content and configuration |
| `src/systems/` | Shared gameplay systems as they are implemented |
| `src/pages/` | Screen components |

This structure is evolving as the game architecture develops.

## Development notes

- Keep route files inside `src/app/`; place reusable components and gameplay logic outside the route directory.
- Prefer mobile-first, cross-platform React Native APIs.
- Use `npx expo install <package>` when adding Expo-compatible native dependencies.
- Check the Expo documentation matching the installed SDK version before changing Expo or React Native APIs.

## License

This project is distributed under the MIT License. See [LICENSE](LICENSE).
