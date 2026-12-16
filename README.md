# galleryty.com — 갤러리 티와이 전시 아카이브

갤러리 티와이(Gallery TY · TY A&C)의 전시 기록 사이트입니다. 정적 HTML 사이트입니다.

상단 메뉴는 **About · Exhibition · Artfair · Contact** 네 개만 씁니다(작가 메뉴는 공개하지 않음).

- `/` Home — 히어로, 현재·다음 전시(아트G 2026), 갤러리 소개, 방문 안내. 전시 목록은 홈에 두지 않고 `/exhibition/`·`/artfair/`에서만 봅니다(홈에 반복 노출하면 중복이라 제거).
- `/exhibition/` 전시 아카이브 — 2014~2026년 갤러리 전시(개인전·기획전·교류전), 연도별 필터, 전시별 포스터·전경·작품 이미지
- `/artfair/` 아트페어 아카이브 — 아트G·GIAF·BAMA·SumSum·서울아트쇼·아트부산 참가 기록
- `/artists/{slug}/` 작가 38인 개별 페이지 — 대표작, 전시 이력, `CV (PDF)`·`Portfolio` 링크 상자(자료가 있는 작가만)
- `/artists/` 작가 목록 — 비공개(메뉴 미노출, `noindex`). 사이트맵에도 넣지 않습니다.
- `/exhibitions/` 옛 주소 — `/exhibition/`·`/artfair/`로 보내는 리디렉트
- `/about/` 연혁 — 2014 통영 개관 → 2020 마산 창동
- `/contact/` 위치·관람 안내·뉴스레터

전시 카드와 상세의 작가 이름은 모두 `/artists/{slug}/` 링크입니다.

## 작가 약력 PDF · 포트폴리오 링크

작가 페이지 상단(작가 이름·작가 노트 아래)에 **`CV (PDF)`**·**`Portfolio (PDF)`**·**`Portfolio`** 상자가 붙습니다. 값은 노션 `🎨 작가 아카이브 (Artists)` DB의 `전체 약력 PDF`(url) 속성이 원본입니다. 예전의 `작품 문의`·`전시 아카이브` 버튼은 페이지 흐름을 끊어 없앴습니다.

```
python3 cv_sync.py      # 노션 → cv_links.json (드라이브 공개 여부까지 확인)
python3 build.py
```

`cv_links.json` 은 `{slug: {artist, url, public}}` 형태이고, `build.py` 는 링크가 있는 작가에게만 상자를 만듭니다(드라이브 링크는 `uc?export=download` 주소로 바꿔 바로 내려받게 합니다). 링크가 없는 작가는 상자가 생기지 않으므로, 노션에 주소만 채우고 `cv_sync.py` 를 돌리면 그대로 반영됩니다.

- `CV (PDF)` — 약력 PDF인 작가 (기본값)
- `Portfolio (PDF)` — PDF가 CV가 아니라 포트폴리오·아트북 성격인 작가. `data.py` 의 `PORTFOLIO_PDF` 집합에 slug를 적습니다 (진미정·설희숙·김진희).
- `Portfolio` — 외부 웹 포트폴리오. `data.py` 의 작가 항목 `link` 값 (이철호 → `https://tyanc.net/leechulho/`).

공개용 PDF는 드라이브 `작가 약력 공개용 (galleryty.com)` 폴더에 사본으로 두고 **링크가 있는 모든 사용자(뷰어)** 로 공유합니다. 원본 약력 파일은 비공개로 그대로 둡니다.

주소·점등 시간: 마산 창동 `동서북13길 17`(구 `창동 72번지`/`창동로 72`), 창동 쇼룸 `창동거리길 19`, 시간 표기는 `Lights on : 10 a.m. / Lights Off : 20 p.m.`

## 작가 페이지의 국영문 병기 본문 · 작품 · 평론

작가 페이지는 `data.py` 작가 항목의 아래 선택 키가 있을 때만 해당 구역을 만듭니다. 값이 없는 작가는 지금처럼 이름·대표작·전시 이력만 나오므로, 자료가 들어온 작가에게만 키를 더하면 됩니다.

| 키 | 페이지 구역 | 내용 |
| --- | --- | --- |
| `note` / `note_en` | 상단 소개 | 짧은 소개(국문·영문) |
| `statement` | `Artist's Note · 작가 노트` | `label`·`label_en`·`ko`·`en`·`source`·`source_en`. 문단은 `\n\n` 으로 나눔 |
| `works` | `Works · 작품` | `img`(downloads 기준 경로)·`cap`·`meta` 목록. `build.py` 가 `assets/artists/{slug}-w{n}.webp` 로 만듬 (크롭 없이 원본 비율) |
| `critique` | `Critique · 평론` | `title`·`title_en`·`by`·`by_label`·`by_en`·`source`·`source_en`·`ko`·`en` |
| `catalogue` | `Catalogue · 도록` | `label`·`label_en`·`meta`·`items`(번호, 규격) |
| `hist` 항목의 `title_en` | 전시 이력 | 영문 전시명을 제목 아래 보조 줄로 표시 |

국영문 본문은 2단(국문·English)으로 나란히 놓이고, 860px 이하에서는 위아래로 쌓입니다. 작품 이미지는 640px 이하에서 1단이 됩니다. 평론·작가노트 원문은 옮겨 적지 말고 원본 파일에서 그대로 넣습니다(오탈자가 생깁니다).

## 배포

GitHub Pages는 **`gh-pages` 브랜치**를 게시 소스로 사용합니다.
수정 후에는 두 브랜치를 함께 갱신합니다.

```
git add -A && git commit -m "..."        # main
git push origin main
git push origin main:gh-pages --force    # 게시 브랜치 동기화
```

## 제작·수정

작업 사본은 `work/galleryty-site/`(전시 데이터 `data.py`, 생성기 `build.py`)에서 만들고
결과물을 이 저장소에 복사합니다. 이미지는 `downloads/wix-galleryty-archive`,
`downloads/wix-tyanc2-archive`의 원본 백업에서 WebP로 최적화해 씁니다.

전시 정보 출처: 노션 `전시 아카이브` DB. 포스터·전경 이미지 출처: 옛 Wix 사이트 백업.
