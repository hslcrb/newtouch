# Newtouch / 뉴터치

Local-first browser interaction laboratory. A Next.js + GSAP product showcase and a locally executed MCP QA runner.

## 설치 · 실행

Node.js 20.9+ 및 Git 필요. 현재는 소스 설치 방식이며 npm 레지스트리에 게시되지 않았다.

```sh
git clone https://github.com/hslcrb/newtouch.git
cd newtouch
node scripts/setup.mjs
npm run mcp
```

MCP는 사용자 PC에서 실행되고 표준 입출력(stdio)으로만 통신한다. HTTP 포트, 중앙 제어 서버, 터널은 없다. 단독 실행 시 입력을 기다리는 것이 정상이다. 호환되는 로컬 MCP 클라이언트에서 아래처럼 절대 경로로 서버 명령을 등록해 실행할 수 있다(설정 키 형식은 호스트마다 다름).

```json
{
  "mcpServers": {
    "newtouch-lab": {
      "command": "node",
      "args": ["/absolute/path/to/newtouch/mcp/server.mjs"]
    }
  }
}
```

지원 도구: lab_open, lab_inspect, lab_activate, lab_close. 독립 Chromium 테스트 페이지에서 카운터와 테마만 조작한다. 실제 로그인 세션, 기존 탭, 임의 URL·코드 실행, 파일 조작은 지원하지 않는다. ChatGPT 웹의 브라우저 권한 제한을 해제하는 도구가 아니며 호스트의 MCP 등록 가능 여부와 정책이 적용된다.

## 쇼케이스

```sh
npm run dev
npm run build
npm test
npm run test:browser
npm run verify
```

쇼케이스는 로컬 실행기와 분리되며 실제 브라우저를 조작하지 않는다. 커서 모션은 시각적 시뮬레이션이다.

[개발기](docs/DEVLOG.md) · [디자인 레퍼런스](docs/DESIGN.md)

`node scripts/setup.mjs`는 의존성과 Chromium을 설치합니다. `npm run verify`는 fixture 테스트, 브라우저 통합 테스트, Next.js 빌드를 차례대로 실행합니다.

## 배포

쇼케이스는 `npm run build`로 `out/`에 정적 생성됩니다. `npm start`로 빌드 결과를 로컬에서 확인할 수 있습니다. Cloudflare Pages 설정: GitHub `hslcrb/newtouch`, 프로덕션 `main`, 빌드 `npm test && npm run build`, 출력 `out`, Node.js 22. 로컬 MCP 프로세스는 배포 대상이 아닙니다.
