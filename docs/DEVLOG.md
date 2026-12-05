# 뉴터치 개발기

## 2026-12-05 · 0.1.0 설계

- 초기 README만 있는 저장소에서 독립 기능 브랜치를 시작했다.
- 제품 의도: 로컬에서 직접 설치하고 실행하는 브라우저 QA 실험실. 웹 쇼케이스와 실행기의 권한 경계를 분리한다.
- 실행 결정: 중앙 호스팅 대신 MCP stdio. 표준 출력에는 프로토콜만 기록한다.
- 범위 결정: 별도 프로필의 오프라인 합성 테스트 문서와 열거된 버튼 3개. 외부 URL, 사용자의 실제 탭, CDP 접속, 자격 증명, 외부 터널 및 임의 JS 실행 미지원.
- QA 모션: 웹 쇼케이스에만 곡선 궤적, 글로우, 스크롤 애니메이션을 적용한다. 실제 자동화 동작은 재현 가능한 locator 클릭이다.
- 호스트 제약: MCP 사용 가능 여부는 호스트의 권한 및 실행 환경에 따른다. 일반 ChatGPT 웹에서 로컬 stdio가 바로 연결된다고 보장하지 않는다.
- 검증 계획: 정적 fixture 테스트, MCP Inspector 연결, Chromium 버튼 동작, Next.js 빌드, 키보드/모바일/reduced motion 확인. 실행 결과는 별도로 기재한다.

## 2026-12-05 · 병합 준비

- 레이아웃에서 참조하는 전역 스타일과 디자인 문서 추가.
- 설치 안내의 기능 브랜치 체크아웃 제거, 기본 브랜치 기준으로 변경.
- 전체 빌드·브라우저·MCP 통합 테스트는 미실행.

## 2026-12-05 · 설치 및 검증

- 셸에서 실행하는 Node.js 설치 스크립트 추가. Windows 및 POSIX용 npm 실행 분기.
- 독립 Chromium의 headless 통합 테스트와 전체 검증 명령 추가.
- Node.js v22.16.0에서 GitHub 원본 blob과 일치하는 fixture.mjs 및 fixture.test.mjs를 실행: 2개 통과, 0개 실패.
- 실행 환경에서 github.com DNS 조회에 실패했다. 의존성 설치, Chromium 통합 테스트 및 Next.js 빌드는 미실행. 실제 배포도 미실행.

## 2026-12-05 · 정적 쇼케이스 배포 설정

- Next.js 정적 내보내기(`output: export`) 설정 추가. 출력물은 `out/`에 생성하며, 로컬 정적 미리보기는 `npm start`를 사용한다.
- Cloudflare Pages의 Git 연동을 사용하도록 설계: `main` 프로덕션, 빌드 전 fixture 테스트, Node.js 22, `out/` 출력. GitHub Actions를 추가하지 않는다.
- 쇼케이스와 로컬 MCP 실행기의 배포 수명주기를 분리한다. 클라우드에는 정적 프런트엔드만 배포한다.
- 배포 결과와 실제 확인 내역은 후속 기록에 남긴다.

## 2026-12-05 · 프로덕션 배포

- Cloudflare Pages 프로젝트 `newtouch` 생성 및 GitHub `hslcrb/newtouch` 연결 완료.
- 공개 주소: https://newtouch-7ob.pages.dev
- `main` 자동 프로덕션 배포 활성화 확인. 프리뷰 브랜치 자동 배포와 PR 댓글은 비활성화했다.
- 최초 수동 실행 배포 ID: `fa28059f-e2ac-4533-90f1-5386601ef968`, 대상 커밋 `28774daf788eb2f5408f43a4758775b3e72b2929`.
- Cloudflare가 저장소 복제, `npm test && npm run build`, 정적 파일 배포를 성공 처리했다. 완료 시각: 2026-12-05 20:15:47 KST.
- 로컬 MCP 통합 테스트 및 별도 브라우저 실기기 시각 검증은 이번 배포에서 수행하지 않았다.


## 2026-12-05 · 커스텀 도메인 연결

- 프로덕션 쇼케이스의 커스텀 호스트명으로 `newtouch.rhee.life`를 선택했다.
- Cloudflare Pages 프로젝트 `newtouch`에 커스텀 도메인을 등록했다. `rhee.life` DNS 존이 활성 상태이며 동일 이름의 기존 DNS 레코드가 없음을 확인했다.
- CNAME `newtouch.rhee.life` → `newtouch-7ob.pages.dev` 생성 및 재조회 확인. Cloudflare 프록시 활성화, TTL 자동.
- Pages 도메인 소유권 검증(verification)은 `active`, HTTP 인증서 검증(validation) 및 도메인 전체 상태는 확인 시점에 `pending`이다. 최종 HTTPS 접속은 아직 검증되지 않았다.
- `main` 기반 기존 Git 자동 배포 설정은 변경하지 않았다. 기존 Pages 주소는 유지한다.
