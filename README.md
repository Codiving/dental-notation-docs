# Dental Notation documentation

[English](README.md) | [한국어](README.ko.md)

Next.js documentation and an interactive chart for the dental-notation 1.0 API.

## Local development

Use Node.js 26 (`nvm use` reads `.nvmrc`). The package engine pins the same runtime
for Vercel and the CI workflow reads `.nvmrc`.

This project installs `dental-notation` from a fixed commit in its public GitHub
repository. The library builds its distribution files during installation using
its `prepare` script. A sibling library checkout or a prior npm release is not
required; clone this repository and run:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. `package.json` and both lockfiles pin the exact library
revision used by the documentation and Vercel preview builds.

## Validation

```sh
npm run typecheck
npm run lint
npm run build
```

The page documents conversion, placeholder conversion, dentition switching,
formatting, validation guards, chart slots, constants/types, errors, and migration
from 0.x. The interactive charts share selected positions across all three
notations and allow permanent/deciduous switching, clearing, and resetting.
Placeholders are selectable for switching but excluded from clinical formatting
and conversion examples.

After an npm release containing the fixes is available, the pinned Git dependency
can be replaced with that published version and both lockfiles regenerated. This
is optional for preview deployment; the pinned public Git dependency works without
local folders or private repository credentials.

## Documentation languages

The site defaults to Korean. Use the 한국어 / English buttons in the header to
switch all descriptions, example comments, chart controls, quadrant labels, and
accessibility text. API identifiers, example results, and library error strings
remain unchanged. Switching languages preserves chart state.

The preference is saved in localStorage (`dental-notation-language`) and restored
after a reload. Switching still works when storage is blocked. The HTML `lang`
attribute and page title follow the selected language. Translation strings live in
`src/i18n/messages.ts`; TypeScript requires both languages to define the same keys.
