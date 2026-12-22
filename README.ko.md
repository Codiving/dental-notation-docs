# Dental Notation 문서

[English](README.md) | [한국어](README.ko.md)

`dental-notation` 1.0 API의 Next.js 문서 사이트와 체험용 치식도입니다.

## 로컬 개발

라이브러리와 문서 프로젝트를 같은 상위 디렉터리에 배치합니다.
문서 프로젝트는 `file:../dental-notation`을 참조하므로 npm 배포 없이 현재 코드를 확인할 수 있습니다.

```sh
cd ../dental-notation
npm ci
npm run build
cd ../dental-notation-docs
npm ci
npm run dev
```

http://localhost:3000 에 접속합니다. 라이브러리 소스를 바꾸면 라이브러리를 다시 빌드하세요.

## 검증

```sh
npm run typecheck
npm run lint
npm run build
```

사이트에서 치식 변환, 가상 위치 포함 변환, 영구치·유치 전환, 포맷팅, 타입 가드,
치식도 슬롯, 상수·타입, 입력 검증, 0.x에서의 이전 방법을 설명합니다.
체험용 치식도는 세 표기법 사이에서 선택 상태를 공유하고, 전환·선택 해제·초기화를 지원합니다.
가상 위치는 전환을 위해 선택할 수 있지만 실제 치아용 포맷·변환 예제에서는 제외합니다.

## 한국어·영어 전환

기본 언어는 한국어입니다. 상단의 **한국어 / English** 버튼으로 설명, 예제 주석,
치식도 조작 버튼, 사분면 이름, 접근성 문구를 함께 전환할 수 있습니다.
API 식별자, 예제 결과, 라이브러리 오류 문자열은 그대로 유지합니다.
언어를 바꿔도 치식도와 선택 상태는 유지됩니다.

선택한 언어는 localStorage의 `dental-notation-language`에 저장해 새로고침 후 복원합니다.
저장소 접근이 차단되어도 현재 페이지에서 언어 전환은 동작합니다.
HTML의 `lang` 속성과 페이지 제목도 선택한 언어를 따릅니다.

번역은 `src/i18n/messages.ts`에서 관리합니다.
TypeScript가 한국어와 영어에 같은 번역 키가 있는지 검사합니다.

## 배포

단독 배포 시 설치 과정에서 형제 디렉터리의 라이브러리에 접근할 수 있어야 합니다.
또는 이번 변경이 포함된 라이브러리를 배포한 뒤 문서 프로젝트의 의존성을 해당 버전으로
바꾸고 lockfile을 다시 생성하세요.
