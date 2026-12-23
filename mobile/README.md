# Tour Zambia: Android app

A native Android app (React Native + Expo, TypeScript). It draws real Android
screens, not a web page in a browser. It shares its data and logic with the
website: the places, ceremonies, tours, road network, routing and fuel
calculator all come from `../src`, so a fix or a new destination appears in
both. The photos come from `../public/images`.

## What is in it so far

| Tab | Screens |
|---|---|
| Home | Welcome, destination types, major waterfalls, this month's ceremonies |
| Destinations | The 6 destination types, a list for each, and a full page per place (photo, highlights, best months, getting there, directions, nearby) |
| Activities | Tours and the traditional ceremonies calendar |
| Planner | Trip planner (saved on the phone), fuel calculator, transport providers, tour operators and important contacts |

Coming next: Stay, Map, Search and offline use.

## Run it

```bash
cd mobile
npm install
npm start          # then press "a" with an Android phone or emulator connected
```

`npm start` first refreshes the photo list (`npm run gen:images`). **Run it
again whenever you add or rename photos** in `public/images/<type>/`.

Other useful commands:

```bash
npm run typecheck        # check the code
npm run bundle:android   # build the Android JavaScript bundle (a quick "does it compile" test)
npm run gen:icons        # rebuild the app icon and splash from public/brand/zambia-moves-you.png
```

## Build an installable APK

The easiest way is Expo's cloud build service (free tier available), which needs
no Android Studio:

```bash
cd mobile
npx eas-cli@latest login
npx eas-cli@latest init            # one-off: links the app to your Expo account
npm run build:apk                  # an APK you can install on a phone for testing
npm run build:aab                  # an .aab bundle for the Google Play Store
```

Or build locally (needs JDK 17 and the Android SDK): `npx expo prebuild
--platform android` then `cd android && ./gradlew assembleRelease`.

## Before publishing to Google Play

- **Package name.** The app id is `com.tourzambia.app` (in `app.json`). It is
  permanent once published, so change it to the one you want first.
- **Signing.** EAS creates and stores the upload key for you the first time.
- **Google Play developer account** (one-off fee) and a store listing: icon,
  screenshots, description and a privacy policy.
- **Maps.** Navigation opens Google Maps through a link, which needs no key. An
  in-app map needs a Google Maps API key (planned).

## How it is organised

```
mobile/
  src/app/        screens (Expo Router: each file is a screen, folders in (brackets) are tab groups)
  src/screens/    bigger screens used by routes
  src/components/ shared building blocks
  src/lib/        app-only helpers
  src/data/       images.generated.ts (made by scripts/gen-images.mjs)
  assets/         app icon, adaptive icon, splash
  scripts/        gen-images.mjs, make-icons.mjs
```

`@/...` imports point at the website's `src` folder; `~/...` imports point at
the app's own `src`.
