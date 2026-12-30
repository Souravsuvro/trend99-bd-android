# Requirements completion register — trend99-bd-android

| Field | Value |
|---|---|
| Repository | [Souravsuvro/trend99-bd-android](https://github.com/Souravsuvro/trend99-bd-android) |
| Default branch | `main` |
| Visibility | public |
| Primary language | Java |
| Last push seen | 2026-12-24 |
| Audit date | 2026-12-27 |
| Auditor | Requirements pass under the github-ops rules. Tree, README, and open PRs. Not a runtime test. |
| Source of truth | This file for scope. Existing non-boilerplate `AGENTS.md` / `CLAUDE.md` / `PLANNING.md` still win on contributor mechanics. |

## Purpose

Bangladesh COD ecommerce Android preview. Native Java. One product per cart. Built so emulator journey tests can run without touching production.

- **Live:** No public web app. Android debug APK is built in CI and is not uploaded.
- **Host:** GitHub Actions on Ubuntu. JDK 17, Gradle 8.9, Android SDK 35. No Gradle wrapper yet.
- **Stack evidence:** Java, Gradle, Espresso. Injectable test transport. Supabase publishable client key only.
- **GitHub description:** Bangladesh-focused COD ecommerce Android app. Android build and emulator testing project.

## How a human or an agent must use this file

1. Do not start work that has no requirement ID below.
2. If the task is missing, add a requirement with status `NOT_STARTED` in the same PR, before the code.
3. Do not move a requirement to `DONE` without evidence (path, test command, or URL).
4. Status values: `DONE`, `PARTIAL`, `NOT_STARTED`, `FROZEN`, `OUT_OF_SCOPE`, `OPEN`, `UNVERIFIED`.
5. `OPEN` means an existing branch or pull request already tracks it. Do not start a second solution.
6. Do not merge to the default branch unless the owner explicitly says to merge.
7. Bot branches are not product branches: `dependabot/*`, `imgbot`, `gh-pages`. Never commit product work onto them.

## Branches at audit time

Human or long-lived branches (this register is committed here):

- `fix/android-ci-sdk-packages`
- `fix/android-ci-setup-android-tools`
- `fix/android-ci-setup-failure`
- `fix/android-ci-workflow`
- `kepler/entire-repositories-plan-next`
- `main` **(default)**

Bot or publish branches (left untouched on purpose):

- None.

## Open pull requests (do not merge from a docs pass)

- #1 fix: harden Android CI to avoid obsolete tools package and ensure wra… (`fix/android-ci-sdk-packages` → `main`, draft)

## Register

### REQ-T99-001 — Preview, not production

- **Status:** `DONE`
- **Priority:** P0
- **Statement:** This repository shall remain a public, credential-free preview. No customer data, no service-role keys, no test passwords in source.
- **Rationale:** README limitations are the contract.
- **Acceptance:**
  - [x] README forbids private credentials and service-role keys
  - [x] CI is documented as not a live Supabase integration
- **Evidence:** README.md Limitations and CI.
- **Stop rule:** Do not add `google-services.json` with secrets, a release keystore, or a production API URL with a secret.

### REQ-T99-002 — Cart scope is intentionally narrow

- **Status:** `DONE`
- **Priority:** P0
- **Statement:** The cart shall hold one product. Token and cart are in memory. There is no token refresh, no AI ranking, no owner console, no images, and no full Bangla localization in this reconstruction.
- **Rationale:** An earlier source had multi-product carts. This tree narrowed the scope so tests are stable. Widening it is a new project.
- **Acceptance:**
  - [x] README states the one-product limit and the excluded features
- **Evidence:** README.md Limitations.
- **Stop rule:** Do not 'restore' multi-product cart, AI ranking, or image upload inside a CI fix.

### REQ-T99-003 — CI journeys

- **Status:** `PARTIAL`
- **Priority:** P0
- **Statement:** CI shall build a debug APK and run four controlled-response Espresso journeys: valid login, invalid login, district/total/COD confirmation, and server stock rejection with a stable retry key. Tests intercept every request. No artifact upload and no Gradle cache storage unless a separate change is approved.
- **Rationale:** Open PR #1 is a draft CI hardening, not a product feature.
- **Acceptance:**
  - [x] README lists the four journeys
  - [x] `.github` exists
  - [ ] PR #1 is still draft and must not be merged from this audit
- **Evidence:** README CI; https://github.com/Souravsuvro/trend99-bd-android/pull/1
- **Stop rule:** Do not point tests at live Supabase. Do not upload the APK. Do not merge the draft CI PR without a green run.

### REQ-T99-004 — Build toolchain pins

- **Status:** `DONE`
- **Priority:** P1
- **Statement:** Builds shall use JDK 17, Gradle 8.9, compile/target SDK 35, via `gradle assembleDebug` and `gradle connectedDebugAndroidTest`.
- **Rationale:** CI already failed before on SDK package drift. Pins stop the next 'helpful' upgrade.
- **Acceptance:**
  - [x] README records the pins
  - [x] `build.gradle`, `settings.gradle`, `gradle.properties` exist
  - [x] Wrapper is intentionally absent
- **Evidence:** README Build section.
- **Stop rule:** Do not add a wrapper, bump AGP, or switch the app to Kotlin or Flutter in a fix branch.

### REQ-T99-005 — Shop search and product-name language switch

- **Status:** `OPEN`
- **Priority:** P1
- **Statement:** The shop shall let shoppers filter the loaded product catalog by English or Bangla product name and switch the displayed product name between English and Bangla.
- **Rationale:** These controls improve product discovery in the Bangladesh COD preview while keeping the existing partial-localization scope explicit.
- **Acceptance:**
  - [x] Search matches case-insensitive substrings in either the English or Bangla product name and updates the visible products as the query changes.
  - [x] The language control switches the displayed product name and search hint while retaining the current query.
  - [x] Empty-catalog and no-match states are shown in the selected language.
- **Evidence:** `app/src/main/java/bd/trend99/app/MainActivity.java`, `shop()` and `renderShopProducts(String)`.
- **Stop rule:** This requirement covers only shop search and product-name presentation. It does not claim full Bangla localization or translate checkout, account, cart, or order flows.

## Toolchain — what is allowed to touch this repository

These tools are connected to the owner. They are not all in scope here.

| Tool | Rule for this repo |
|---|---|
| GitHub (`github-ops`) | Source of truth. Read this register before editing. Do not merge to the default branch, force-push, delete branches, or close issues without an explicit instruction. |
| Python PEP 8 reviewer | Does not apply. Do not reformat this repo with PEP 8 or Black. |
| Vercel | Not evidenced at the repo root. Do not add Vercel as a drive-by. |
| Netlify | Not evidenced. Do not add Netlify beside an existing host. |
| Figma | Design reference only if a file URL is already in the repo. Do not redesign the UI from a blank file. |
| HyperFrames by HeyGen | Video only if a requirement ID in this register asks for video. |
| Metricool, Canva, Gamma | Marketing side-tools. Do not import their exports as application source, and do not put client tokens in git. |
| Whop | Not a payment rail unless a requirement names Whop. |
| ClickUp, Excalidraw, Google Drive | Notes, diagrams, and assets. They do not override this register. Do not dump Drive folders into the repo. |
| Wix | Only if this register or `wix.config.json` / `wix-blocks/` says this is a Wix app. |

If a tool is not named by a requirement, leave it alone.

## Verification note

This audit did not install dependencies, run test suites, or click through production. `DONE` means the repository already documents or contains the artifact. `PARTIAL` means the contract is written and the behavior was not re-executed. Re-check before telling a client the feature is finished.
