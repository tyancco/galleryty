# galleryty.com — 갤러리 티와이 전시 아카이브

갤러리 티와이(Gallery TY · TY A&C)의 전시 기록 사이트입니다. 정적 HTML 5페이지로 구성됩니다.

- `/` Home — 갤러리 소개, 현재·다음 전시(아트G 2026), 주요 전시, 작가, 방문 안내
- `/exhibitions/` 전시 아카이브 — 2014~2026년 80건, 연도별 필터, 전시별 포스터·전경·작품 이미지
- `/artists/` 작가 10인 — 대표작과 갤러리 전시 이력
- `/about/` 연혁 — 2014 통영 개관 → 2020 마산 창동
- `/contact/` 위치·관람 안내·뉴스레터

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
