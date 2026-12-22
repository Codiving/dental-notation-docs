const en = {
  pageTitle: "Dental Notation | Documentation",
  languageLabel: "Documentation language",
  introductionTitle: "Introduction to Dental Notation",
  introductionBody:
    "A TypeScript library for converting and displaying FDI, Universal, and Palmer dental notation. It supports permanent teeth, deciduous teeth, and display-only chart placeholders.",
  installingTitle: "Installing",
  installingBody: "The examples below use the 1.0 API.",
  usingNpm: "Using npm:",
  usingYarn: "Using yarn:",
  usingPnpm: "Using pnpm:",
  typesTitle: "Dental Notation Types",
  typesLayout:
    "Permanent teeth use 32 positions. Deciduous teeth use 20 actual teeth and 12 display-only placeholders to keep the same chart layout.",
  typesPlaceholders:
    "Faded values such as 58, A2, and HUR are placeholders, not clinical tooth identifiers.",
  typesApis:
    "Use getToothSlots for chart positions and convertTeethWithPlaceholder when converting these display values.",
  demoTitle: "Try it out yourself",
  demoBody:
    "Select positions in any chart, then switch permanent and deciduous values. All three charts share the same selection. Faded values are display-only placeholders; select and switch them to restore permanent teeth.",
  notationLabel: "Notation",
  permanentTitle: "Permanent teeth (32)",
  deciduousTitle: "Deciduous teeth (20 teeth + 12 placeholders)",
  switchDentition: "Switch dentition",
  clearSelection: "Clear selection",
  resetChart: "Reset chart",
  selectedValues: "Selected values (including placeholders)",
  clinicalValues: "Clinical teeth used by formatTeeth / convertTeeth",
  emptySelection: "(no clinical teeth selected)",
  placeholderLabel: "display placeholder",
  "upper-right": "Upper Right",
  "upper-left": "Upper Left",
  "lower-right": "Lower Right",
  "lower-left": "Lower Left",
  apiTitle: "API reference · 1.0",
  apiIntroduction:
    "FDI values are numbers; Universal and Palmer values are strings. Each input array must use a single notation. Mutable and readonly arrays are accepted, including the exported constants. Inputs are never modified.",
  convertDescription:
    "Convert permanent and actual deciduous teeth. The destination determines the return type. Order and duplicates are preserved; placeholders are rejected.",
  placeholderDescription:
    "Convert actual teeth and display-only placeholders. The same input validation and destination type inference apply.",
  switchDescription:
    "Toggle each chart position between permanent and deciduous values while keeping its notation and input order. Positions without deciduous teeth become placeholders. This is a chart position operation.",
  formatDescription:
    "Sort clinical teeth into chart order and show ranges or individual values. FDI ranges stay within a quadrant; Universal and Palmer ranges stay within an arch. When both dentitions occupy the same position, both values remain individual in input order. Duplicate values are retained. The optional prefix applies to FDI and Universal; Palmer has no prefix.",
  guardsDescription:
    "Type guards accept unknown values and return true only for actual teeth. They do not report whether a patient has that tooth.",
  slotsDescription:
    "Return 32 slots in upper-right, upper-left, lower-right, lower-left order, with slot numbers 1–8 in each quadrant. Permanent charts contain 32 teeth; deciduous charts contain 20 teeth and 12 placeholders. Matching quadrant and slot values refer to the same screen position in either dentition. Slot numbers follow display order, not distance from the midline.",
  constantsTitle: "Constants and types",
  constantsDescription:
    "Each notation exports PERMANENT_TEETH (32), DECIDUOUS_TEETH (20), TEETH (52), and TEETH_WITH_PLACEHOLDER (64), prefixed with FDI_, UNIVERSAL_, or PALMER_. Corresponding types include FdiPermanentTeeth, FdiDeciduousTeeth, FdiTeeth, and FdiTeethWithPlaceholder, with Universal and Palmer equivalents. Shared types are NotationType, Teeth, TeethWithPlaceholder, Dentition, ToothQuadrant, and ToothSlot.",
  errorsTitle: "Validation and errors",
  errorsDescription:
    "Conversion, switching, and formatting reject mixed notations, unknown values, undefined entries, and sparse arrays. Only the placeholder-aware conversion and switching APIs accept placeholders. Empty arrays are accepted. Target notation and format options are validated even with an empty input.",
  migrationTitle: "Migrating from 0.x",
  migrationDescription:
    "Version 1.0 removes the previous names and quadrant exports. Replace Primary with Permanent, Baby with Deciduous, and Tmp/NonExist with Placeholder. Use getToothSlots instead of quadrant constants and conversion tables.",
  placeholderComment: "placeholder",
  wrongValueTypeComment: "wrong value type",
  throwsComment: "throws",
};

export type Messages = { [Key in keyof typeof en]: string };
export type Locale = "ko" | "en";

const ko: Messages = {
  pageTitle: "Dental Notation | 치식 문서",
  languageLabel: "문서 언어",
  introductionTitle: "Dental Notation 소개",
  introductionBody:
    "FDI, Universal, Palmer 치식의 변환과 표시를 지원하는 TypeScript 라이브러리입니다. 영구치, 유치, 치식도의 화면용 가상 위치(placeholder)를 다룹니다.",
  installingTitle: "설치",
  installingBody: "아래 예제는 1.0 API를 기준으로 작성되었습니다.",
  usingNpm: "npm 사용:",
  usingYarn: "yarn 사용:",
  usingPnpm: "pnpm 사용:",
  typesTitle: "치식 표기법",
  typesLayout:
    "영구치는 32개 위치를 사용합니다. 유치는 실제 치아 20개와 화면용 가상 위치 12개를 사용해 영구치와 같은 치식도 배치를 유지합니다.",
  typesPlaceholders:
    "흐리게 표시된 58, A2, HUR 등의 값은 화면용 가상 위치이며 실제 치아 식별자가 아닙니다.",
  typesApis:
    "치식도 위치는 getToothSlots로 생성하고, 화면용 가상 위치가 포함된 값은 convertTeethWithPlaceholder로 변환합니다.",
  demoTitle: "직접 사용해 보기",
  demoBody:
    "어느 치식도에서든 위치를 선택한 뒤 영구치와 유치를 전환할 수 있습니다. 세 치식도는 선택 상태를 공유합니다. 흐리게 표시된 값은 화면용 가상 위치이며, 선택 후 전환하면 영구치로 돌아옵니다.",
  notationLabel: "치식",
  permanentTitle: "영구치 (32개)",
  deciduousTitle: "유치 (실제 치아 20개 + 가상 위치 12개)",
  switchDentition: "영구치·유치 전환",
  clearSelection: "선택 해제",
  resetChart: "치식도 초기화",
  selectedValues: "선택한 값 (가상 위치 포함)",
  clinicalValues: "formatTeeth / convertTeeth에 사용하는 실제 치아",
  emptySelection: "(선택한 실제 치아가 없습니다)",
  placeholderLabel: "화면용 가상 위치",
  "upper-right": "상악 우측",
  "upper-left": "상악 좌측",
  "lower-right": "하악 우측",
  "lower-left": "하악 좌측",
  apiTitle: "API 문서 · 1.0",
  apiIntroduction:
    "FDI 값은 숫자이고 Universal과 Palmer 값은 문자열입니다. 각 입력 배열은 하나의 표기법만 사용해야 합니다. 공개 상수를 포함한 일반 배열과 readonly 배열을 모두 받으며, 입력을 수정하지 않습니다.",
  convertDescription:
    "영구치와 실제 유치를 다른 표기법으로 변환합니다. 대상 표기법에 따라 반환 타입이 정해집니다. 입력 순서와 중복은 유지하며, 화면용 가상 위치는 허용하지 않습니다.",
  placeholderDescription:
    "실제 치아와 화면용 가상 위치를 함께 변환합니다. 입력 검증과 대상 표기법에 따른 타입 추론은 convertTeeth와 동일하게 적용됩니다.",
  switchDescription:
    "각 치식도 위치를 영구치와 유치 사이에서 전환하며, 표기법과 입력 순서를 유지합니다. 유치가 없는 위치는 화면용 가상 위치가 됩니다. 임상적인 치아 대체 관계가 아닌 치식도의 위치를 전환하는 기능입니다.",
  formatDescription:
    "실제 치아를 치식도 순서로 정렬해 범위 또는 개별 값으로 표시합니다. FDI 범위는 같은 사분면 안에서, Universal과 Palmer 범위는 같은 상악 또는 하악 안에서 묶습니다. 영구치와 유치가 같은 위치에 있으면 입력 순서대로 각각 표시하고, 중복 값도 유지합니다. 선택적 접두사는 FDI와 Universal에 적용하며 Palmer에는 적용하지 않습니다.",
  guardsDescription:
    "타입 가드는 unknown 값을 받아 실제 치아 값일 때만 true를 반환합니다. 환자에게 해당 치아가 실제로 존재하는지를 판단하는 기능은 아닙니다.",
  slotsDescription:
    "상악 우측 → 상악 좌측 → 하악 우측 → 하악 좌측 순서로 32개 슬롯을 반환합니다. 각 사분면의 슬롯 번호는 1~8입니다. 영구치 치식도에는 실제 치아 32개, 유치 치식도에는 실제 치아 20개와 가상 위치 12개가 들어갑니다. quadrant와 slot이 같으면 영구치·유치에서 같은 화면 위치를 뜻합니다. 슬롯 번호는 정중선으로부터의 거리가 아닌 화면 표시 순서입니다.",
  constantsTitle: "상수와 타입",
  constantsDescription:
    "표기법마다 FDI_, UNIVERSAL_, PALMER_ 접두사가 붙은 PERMANENT_TEETH(32개), DECIDUOUS_TEETH(20개), TEETH(52개), TEETH_WITH_PLACEHOLDER(64개)를 제공합니다. 대응 타입은 FdiPermanentTeeth, FdiDeciduousTeeth, FdiTeeth, FdiTeethWithPlaceholder이며 Universal과 Palmer도 같은 구조입니다. 공통 타입으로 NotationType, Teeth, TeethWithPlaceholder, Dentition, ToothQuadrant, ToothSlot을 제공합니다.",
  errorsTitle: "입력 검증과 오류",
  errorsDescription:
    "변환·전환·포맷 함수는 표기법이 섞인 배열, 알 수 없는 값, undefined, 빈 칸이 있는 배열을 거부합니다. 가상 위치를 지원하는 변환 함수와 전환 함수만 가상 위치를 허용합니다. 빈 배열은 허용하지만, 입력이 비어 있어도 대상 표기법과 포맷 옵션을 검증합니다.",
  migrationTitle: "0.x에서 이전하기",
  migrationDescription:
    "1.0에서는 기존 이름과 사분면별 공개 항목을 제거했습니다. Primary는 Permanent로, Baby는 Deciduous로, Tmp/NonExist는 Placeholder로 바꾸세요. 사분면별 상수와 변환 테이블 대신 getToothSlots를 사용합니다.",
  placeholderComment: "화면용 가상 위치",
  wrongValueTypeComment: "값의 타입이 다름",
  throwsComment: "예외 발생",
};

export const messages: Record<Locale, Messages> = { ko, en };
