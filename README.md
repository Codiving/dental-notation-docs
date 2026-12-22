# Dental Notation documentation

[English](README.md) | [한국어](README.ko.md)

Next.js documentation and an interactive chart for the dental-notation 1.0 API.

## Local development

Keep the library and this project in sibling directories. This project depends on
`file:../dental-notation` so the examples exercise the current library without
requiring an npm release.

```sh
cd ../dental-notation
npm ci
npm run build
cd ../dental-notation-docs
npm ci
npm run dev
```

Open http://localhost:3000. Rebuild the library after changing its source.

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

A standalone deployment needs the sibling library available during installation,
or a published release containing these changes. To consume a published release,
replace the local dependency with that release and regenerate the lockfiles.

## Documentation languages

The site defaults to Korean. Use the 한국어 / English buttons in the header to
switch all descriptions, example comments, chart controls, quadrant labels, and
accessibility text. API identifiers, example results, and library error strings
remain unchanged. Switching languages preserves chart state.

The preference is saved in localStorage (`dental-notation-language`) and restored
after a reload. Switching still works when storage is blocked. The HTML `lang`
attribute and page title follow the selected language. Translation strings live in
`src/i18n/messages.ts`; TypeScript requires both languages to define the same keys.
