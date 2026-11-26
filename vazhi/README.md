# Vazhi

**Your everyday journey, made simple.**

English, Tamil and Sinhala passenger and driver PWA built with Laravel 13, PHP 8.3+ and a MySQL-ready relational schema. The interface uses Blade, CSS and vanilla JavaScript; no Node build is needed. It can be installed from a supported phone browser when served over HTTPS. This is a working MVP, not a native Flutter/Android/iOS package.

## Included

- Passenger origin/destination search, government/private and AC filters, fare/duration sorting.
- Daily sample service timetable, stop-by-stop schedules, fares, service information and reported delays.
- Saved journeys in local device storage; route exploration and an all-services timetable.
- Driver sign-in, assigned-trip workspace, stop/status/delay updates persisted to the database.
- Ownership checks, input validation, CSRF protection, hashed passwords and login throttling.
- Passenger data refresh every 30 seconds while visible. Driver-reported stops, not GPS tracking.
- Install manifest, 192/512 PNG icons, static-asset service worker and an explicit offline page.
- Responsive desktop and mobile layouts. Tap the profile button at the top right for driver access on mobile.

## Run the current local demo

Dependencies are already installed. From this directory:

```sh
php artisan serve --host=127.0.0.1 --port=8000
```

Open http://127.0.0.1:8000. The local `.env` uses SQLite so the demo works without an installed database server. SQLite and `.env` are excluded from Git.

Demo driver: `driver@vazhi.test` / `VazhiDemo!2026`.

## Set up with MySQL

Install PHP 8.3+, Composer and MySQL 8+. Enable PDO MySQL, mbstring, XML, ctype, curl, fileinfo and other Laravel-required PHP extensions.

1. Run `composer install`.
2. Create a MySQL database named `vazhi` and a dedicated database user.
3. Copy `.env.example` to `.env`. This template defaults to MySQL. Set `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME` and `DB_PASSWORD` to your actual values.
4. Run `php artisan key:generate`.
5. Run `php artisan migrate --seed` for sample data, or `php artisan migrate` for an empty database.
6. Run `php artisan serve` for local development.

No MySQL server was present during development; automated database tests ran against SQLite. The migration uses Laravel schema primitives supported by MySQL, but MySQL runtime validation remains to be done.

## Tests

```sh
php artisan test
node --check public/app.js
```

Feature tests cover page/data retrieval, driver login, update persistence, guest denial, cross-driver access denial, invalid updates and invalid login.

## Deploy and install on phones

Serve Laravel on a PHP-capable host with `public/` as the document root, HTTPS, a persistent MySQL database, `APP_ENV=production`, `APP_DEBUG=false`, secure cookies, and writable `storage/` and `bootstrap/cache/`. Set the application URL, run migrations, then `php artisan optimize`. The current Sites hosting runtime cannot run this PHP/MySQL backend, so no hosted deployment is included.

On Android, open the HTTPS URL in Chrome and select **Install app** or **Add to Home screen**. On iPhone, open in Safari and select **Share → Add to Home Screen**. Phone installation has not been tested on physical devices. The PWA is online-first: it does not cache driver accounts or stale timetable responses.

## Data and next steps

The eight seeded Sri Lankan services, times, fares, registrations and stop reports are fictional demonstration data. They repeat daily and are not verified bus information. The date selector chooses a day for the repeating sample schedule; dated trip instances, exceptions and historical status are not implemented. Delays/status currently belong to the service record and should be moved to dated trip instances before operational use.

This version does not include live GPS, booking, payments, push notifications, dated timetable editing, or native app-store packages. Production work should add operator onboarding, dated runs, audited schedule management, verified service data, driver provisioning and password recovery. Do not seed or retain the publicly documented demo driver on a production service.

For a future native app, use Flutter (Dart) for Android/iPhone and expose this Laravel domain through authenticated versioned JSON APIs. The current browser app uses same-origin session authentication and is not yet a mobile API backend.

## Languages

Use the language selector in the top bar to switch between English, தமிழ் and සිංහල. The selection is saved on the current device. Menus, search fields, city and stop names, service details, statuses, help content and driver forms are localized. Operator brands, registration numbers, account names and emails remain as provided. Canonical English values are retained for filtering and driver update requests. Changing language preserves unsent driver form edits.

Translations are in `public/i18n.js`. Tamil and Sinhala use Noto Sans script fonts with system fallbacks. The native date picker follows the browser/OS language; displayed journey dates and times use the selected application locale.
## Google Maps route preview

The route panel embeds a Google destination map and lets passengers switch between the selected service's start and destination stops. Each bus card has a Map button; the selected service is highlighted. External directions open Google Maps with the origin and destination already filled in. The panel remains available on phones and supports all three languages. Repeated timetable refreshes keep the map's current pan/zoom when its URL has not changed.

By default, stop maps use Google's standard embedded-map URL; no key is configured. The Open directions action uses Google's documented Maps URLs. These are driving directions and can differ from an operator's bus route. Bus times and fares still come from the sample timetable, not from Google, and live GPS tracking is not included.

For the official Maps Embed API road-route view, set `GOOGLE_MAPS_EMBED_KEY` in `.env`, enable Maps Embed API for that Google project, restrict the browser key to your website's HTTP referrers and Maps Embed API, and run `php artisan config:clear`. This adds a Road route tab inside the panel. Do not use an unrestricted or server-only secret key. The authenticated API mode is implemented but has not been exercised with a real key.

The local page, JavaScript syntax, map URL generation, locale handling, CSS structure and backend tests passed. External iframe rendering could not be visually verified in the available environment. The Open in Google Maps link is always available if a browser or network blocks the embed.

Google documentation: https://developers.google.com/maps/documentation/urls/get-started and https://developers.google.com/maps/documentation/embed/get-api-key

## Journey details design

View journey opens a responsive route-detail dialog with a departure/arrival hero, an ordered stop timeline, a fare and service information card, saved-journey action and Google Maps directions. The timeline labels a last reported stop only for On route or At stop services. Scheduled services do not imply live progress. Saving from the dialog updates its state immediately. The design includes light/dark themes and all three application languages.

## Registration and administration

- `/register`: passenger registration or a driver access request. Passwords require at least 10 characters including letters and numbers, must be confirmed, and are hashed by Laravel. Registration signs the user in. Email verification and password recovery are not implemented.
- `/login`: account sign-in. Approved drivers return to their driver workspace; passengers return to bus search; administrators go to the dashboard.
- `/admin/login`: administrator sign-in.
- `/admin`: protected overview, service management and account lists. Statistics come from stored services and users. Search and status/role filters work in all three languages. Administrators can approve pending driver requests, assign approved drivers, and change a service's fare, status, delay and current stop. Timetable creation/deletion and historical reports are outside this version.

The local demo administrator is **admin@vazhi.test / VazhiAdmin!2026**. Use the demo account button on the admin sign-in page. AdminDemoSeeder creates this account only in local/testing environments; it refuses to promote an existing non-admin account with the same email. Existing driver records are preserved by the role migration. For this update only the role migration and the dedicated admin seeder were run on the local database; existing service edits were retained.

Do not deploy the local demo database or documented demo credentials to production. A production administrator must be provisioned by a trusted operator; public registration can never create an administrator. The role field is not mass assignable. Admin routes and JSON endpoints enforce server-side admin checks, and driver updates still enforce driver role and trip ownership.

The pages share the existing theme and language controls. Account-page translations are in `public/account-languages.js`; styles and interactions are in `public/portal.css`, `public/portal.js`, and `public/admin.js`. Automated tests cover registration, duplicate email, password confirmation, normalization, forbidden admin registration, role-gated access, approval and service updates. Runtime HTTP checks also covered CSRF-protected login, dashboard/data retrieval and logout. Visual desktop inspection was unavailable because the native computer-use helper was not running.
