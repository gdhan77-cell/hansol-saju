# 60갑자 물상 표지 그림 (assets/ilju)

한솔명리 사주 분석서 **표지 그림** 60종과 그 물상 원칙 매핑입니다.

- 원칙 문서: `documents/한솔명리_60갑자_물상원칙.md` (v1.0, 2026-12-01)
- 이미지: `NN_romanized.jpg` — 60갑자 순서(甲子=01 … 癸亥=60), 가로 800px, JPEG q85, 장당 약 30~150KB
- 매핑: `manifest.json` (데이터) / `ilju-map.js` (`window.HANSOL_ILJU`, `HANSOL_ILJU_BY_HANJA`, `HANSOL_ILJU_BY_KEY`)

## 쓰는 법

```js
// 일주 한자(예: 사주 엔진의 day pillar hanja)로 표지 그림 찾기
var it = window.HANSOL_ILJU_BY_HANJA['甲子'];
// it.title  "한겨울 맑은 밤 눈을 이고 선 늙은 소나무"
// it.desc   한 줄 물상 설명
// it.url    "https://gdhan77-cell.github.io/hansol-saju/assets/ilju/01_gapja.jpg"
```

## 원칙 요약

- **천간 = 무엇이** (존재형 10종: 큰 나무·풀꽃·해·등불·산·밭·쇠·옥·바다·이슬)
- **지지 = 언제 어디서** (무대 12종: 계절·시간·자연환경)
- **관계 = 어떻게** (生·剋·比和·洩 → 제목의 형용사: 이고 선·기우는·잠긴·피어오르는)
- 계절 정합성은 엔진 검수 항목 V005(물상 계절 모순)와 같은 규칙을 따릅니다. 한여름 갑자에 눈·얼음, 한겨울 갑자에 아지랑이는 원칙 위반입니다.
- 그림 문법: 4:3, 포토리얼, 자연광, 저채도 한지 톤, 사람·문자·워터마크 없음, 하단 여백에 표지 제목을 얹을 수 있는 구도.

이미지는 이 폴더의 파일을 직접 참조하세요. 교체·추가 시에는 원칙 문서 → `manifest.json`(`ilju-map.js`) → 이미지 순서로 고칩니다.
