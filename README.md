# 광교산울교회 온라인 주보

매주 주보 한 호를 추가하면 최신 주보, 주차별 페이지, 지난 주보 목록이 자동으로 만들어지는 사이트입니다.

## 주소 구조

| 주소 | 내용 |
|---|---|
| `/` | 늘 최신 주보 (QR과 밴드 소개글에 넣는 주소) |
| `/2026-12-13/` | 그 주의 주보 (바뀌지 않는 영구 주소) |
| `/2026-12-13/jubo-2026-12-13.pdf` | 인쇄본 PDF |
| `/archive/` | 지난 주보 목록 |

## 폴더

- `content/church.json`: 교회 기본 정보(계좌, 예배 시간, 섬기는 분들, 주소). 바뀔 때만 고칩니다.
- `content/bulletins/YYYY-MM-DD.json`: 주보 한 호. 매주 하나씩 추가합니다.
- `content/pdf/YYYY-MM-DD.pdf`: 그 주 인쇄본 PDF(선택).
- `template.html`, `assets/`: 화면 틀과 디자인.
- `build.py`: 사이트 생성. `python3 build.py`를 실행하면 `_site/`가 만들어집니다.
- `.github/workflows/deploy.yml`: main 브랜치에 올리면 GitHub Pages에 자동 배포합니다.

## 매주 순서

1. 주보 PDF를 Claude에게 전달합니다.
2. Claude가 `content/bulletins/날짜.json`과 `content/pdf/날짜.pdf`를 추가해 main 브랜치에 올립니다.
3. 1~2분 뒤 사이트에 반영됩니다.
4. 밴드에 주차별 주소(`/날짜/`)를 올립니다.

## 설정 (`content/church.json`)

- `domain`: 도메인을 연결하면 적습니다(예: `"jubo.example.kr"`). CNAME 파일이 자동으로 생깁니다.
- `siteUrl`: 전체 주소(예: `"https://jubo.example.kr/"`). QR과 밴드 미리보기 이미지에 쓰입니다.
- `noindex`: `true`이면 검색엔진에 노출되지 않습니다(기본값).
- `showStats`: `false`로 바꾸면 헌금·출석 통계가 화면에서 빠집니다.

## 공개 전 확인

- 개인 휴대폰 번호는 넣지 않습니다.
- 책 발췌문 같은 저작물 원문은 길게 싣지 않습니다.
- 유아세례·새가족 대상자 이름은 동의를 받은 경우에만 넣습니다.
