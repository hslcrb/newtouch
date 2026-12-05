# Newtouch 디자인 시스템

## 방향

로컬 우선 QA 도구를 소개하는 인터랙티브 에디토리얼 쇼케이스. 실제 브라우저 제어와 시각적 데모를 분리한다.

| 토큰 | 값 | 역할 |
|---|---|---|
| Paper | #F4FAE9 | 밝은 배경 |
| Ink | #12382C | 텍스트 |
| Mint | #A0F0C7 | 주요 그래픽 |
| Citrus | #DEFF79 | 강조 |
| Forest | #143B2E | 콘솔 영역 |

참고 방향: 21st.dev의 ibelick Spotlight, 실험실 콘솔과 에디토리얼 타이포그래피. GSAP ScrollTrigger, pointer-follow 조명, 독립 SVG 모션 데모를 자체 구현했다. 외부 컴포넌트 코드를 그대로 복사하지 않았다.

접근성: 키보드 포커스, reduced-motion 분기, 좁은 화면의 단일 열 배치. 브라우저 실기기 확인은 별도 필요하다.
