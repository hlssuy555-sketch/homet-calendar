# 아침 7시 홈트 달력

아침 7시 홈트 루틴을 보는 모바일 웹앱입니다. 갤럭시(삼성 인터넷·크롬)에서
**홈 화면에 추가**하면 일반 앱처럼 아이콘으로 열립니다.

- 배포: GitHub Pages (정적 파일만 사용, 빌드 필요 없음)
- 화면: 월간 달력(월~일) + 날짜를 누르면 그날 기구별 운동·세트 체크
- 기록: 이 기기의 `localStorage`에만 저장됩니다 (공개 저장소에는 개인 기록을 올리지 않습니다)

## 파일 구성

| 파일 | 역할 |
| --- | --- |
| `index.html` | 화면 뼈대 |
| `style.css` | 모바일(360~412px) 우선 스타일, 다크 모드 없음 |
| `app.js` | 달력·통계·상세 패널·저장 로직 |
| `data.json` | 루틴·주간 계획·운동 메뉴 틀 (개인 기록 제외, 앱이 `fetch`로 읽음) |
| `fallback.js` | `data.json`의 내장 사본 (파일로 직접 열 때 사용) |
| `manifest.json` | PWA 매니페스트 (standalone, 아이콘) |
| `sw.js` | 오프라인 캐시 (앱 셸) |
| `icon-*.png`, `icon.svg` | 아이콘 |
| `tools/sync_data.py` | `workouts/log.json` → `data.json` 동기화 도구 |

## 맨몸 기간 (2026-11-23 ~ 2026-12-20)

- `data.json`의 `bodyweight_only_until`(현재 `2026-12-20`)까지는 `bodyweight_menus`(맨몸 전용)가,
  그 다음 날(`2026-12-21`)부터는 `menus`(바벨 27kg·7kg 빈 바·10kg 원판·풀업바·밴드·푸시업바) 가 자동으로 쓰입니다.
- 앱 상단과 날짜 상세 패널에 `1~2주 차 · 맨몸 적응` / `3주 차~ · 기구 루틴` 배지가 표시됩니다.
- `bodyweight_only_until`만 바꾸면 기간이 늘거나 줄어듭니다(그 날짜까지 맨몸).

## 기간 한정 루틴 (`custom_periods`)

정규 주간 루틴 대신 며칠 동안만 다른 메뉴를 보여 주려면 `data.json`의 `custom_periods`에 기간을 추가합니다.
기간 안의 날짜는 `menus`·`bodyweight_menus`보다 먼저 적용되고, 기간이 끝나면 자동으로 정규 루틴으로 돌아갑니다.

```json
{
  "id": "trip-2026-12",
  "from": "2026-12-07",
  "to": "2026-12-11",
  "weekdays_only": true,
  "label": "출장 주간",
  "phase_label": "출장 주간 · 가볍게",
  "plan_key": "custom",
  "short": ["푸시업", "스쿼트"],
  "note": "출장 기간엔 운동보다 몸 푸는 느낌으로.",
  "menu": { "title": "푸시업 · 스쿼트", "goal": "출장 스트레칭 루틴", "duration": "10~15분", "items": [] }
}
```

- `weekdays_only: true`이면 기간 안의 토·일은 정규 주말 휴식으로 둡니다.
- `weekdays: [1, 3, 5]`처럼 요일(0=일 … 6=토)을 적으면 그 요일에만 적용되고, 다른 요일은 다음 기간이나 정규 루틴이 쓰입니다. 같은 기간에 두 메뉴를 번갈아 넣을 때 기간을 두 개로 나눠 씁니다(예: 월·수·금 `푸시업 · 하체`, 화·목 `턱걸이 · 하체`).
- `short`는 달력 칸에 두 줄로 들어갈 짧은 이름이고, `note`는 날짜 상세 패널 상단에 표시됩니다.
- 종목 `id`는 기록(`sets`)의 키이므로 기간을 다시 쓸 때도 같은 종목이면 id를 유지합니다.

## 40초 휴식 타이머

날짜 상세 패널에서 세트 버튼(`1`, `2` …)을 눌러 **완료로 체크하면 40초 휴식 타이머**가 자동으로 시작됩니다.

- 해제(OFF)할 때는 타이머가 시작되지 않고, 그날 모든 세트를 다 채운 마지막 세트에서는 타이머 없이 `오늘 운동 완료` 표시만 뜹니다.
- 휴식 중 다른 세트를 체크하면 40초로 리셋되어 다시 시작합니다.
- 패널 구성: 남은 시간(`00:40` → `00:00`), 진행 게이지, 직전 세트 안내, `+10초`, `건너뛰기`/`닫기`, 알림음 토글(`🔔`/`🔕`), 완료 후 `다시 40초`.
- 시트 헤더의 `⏱ 40초` 버튼으로 언제든 수동 시작할 수 있습니다.
- 0초가 되면 패널이 주황 강조와 `휴식 끝! 다음 세트 시작 💪`로 바뀌고, Web Audio 알림음(외부 파일 없음) + 진동(`navigator.vibrate`)이 울립니다.
- 남은 시간은 `Date.now()` 기준 종료 시각으로 계산해, 화면을 꺼 두었다 돌아와도 정확합니다.
- 브라우저 알림은 **원할 때만**: 패널의 `알림 켜기`를 누르면 권한을 요청하고, 허용하면 백그라운드 알림도 함께 표시합니다(강제 팝업 없음).
- 알림음 설정은 `localStorage` 키 `homet.timer.sound`(`on`/`off`)에 기기에만 저장됩니다.

## 운동 메뉴 고치기

`data.json`의 `menus` 를 고치면 됩니다(기간 한정 루틴은 `custom_periods[].menu`). 항목 하나는 이렇게 생겼습니다.

```json
{
  "id": "lower-squat",
  "name": "바벨 백 스쿼트",
  "equipment": "바벨 27kg",
  "sets": 4,
  "reps": "10~12회",
  "note": "무릎과 발끝 같은 방향"
}
```

`id`는 기록(`sets`)의 키로 쓰이므로 **이미 쓴 id는 바꾸지 마세요.**

## 루틴 동기화

`workouts/log.json`에서 루틴·메뉴 틀을 가져와 이 저장소의 `data.json`·`fallback.js`를 갱신할 때:

```bash
cd workouts/webapp
python3 tools/sync_data.py            # workouts/log.json 자동 탐색 → data.json + fallback.js 갱신
git add data.json fallback.js && git commit -m "루틴 동기화" && git push
```

`sync_data.py`는 `start_date`·`routine_name`·`equipment`·`weekly_plan`·`bodyweight_only_until`만
옮기고 `menus`·`menu_labels`는 그대로 둡니다. 개인 기록(`records`)은 옮기지 않고
항상 `{}`로 비워 두므로, 공개 커밋에 운동 기록이 섞이지 않습니다.

## 기록이 저장되는 곳

- 앱에서 직접 누른 체크 → 브라우저 `localStorage` 키 `homet.calendar.v1` (그 기기 안에만 저장)
- 이 저장소는 공개되어 있어 개인 기록을 올리지 않습니다. `data.json`·`fallback.js`의 `records`는 항상 비어 있습니다.
- 기록은 기기에만 있으므로, 브라우저 데이터를 지우거나 기기를 바꾸면 함께 사라집니다(자동 백업 없음).
- `이 날짜 기록 지우기` → 그 날짜만 기기 기록에서 지웁니다.
- `내 기록 초기화`(하단) → 이 기기에 저장된 기록 전체를 지웁니다.

## 고칠 때 주의

- `style.css`, `app.js`, `fallback.js`, `manifest.json` 을 고치면 `index.html` 의 `?v=` 숫자를 하나 올려 주세요.
  (GitHub Pages 는 정적 파일을 10분간 캐시하고, service worker 도 앱 셸을 캐시합니다.)
- `preview/mobile.html` — 갤럭시 폭(360/390/412px)과 날짜 상세 패널을 한 화면에서 확인하는 점검용 페이지입니다.
  배포 URL 뒤에 `/preview/mobile.html` 을 붙이면 열립니다.
- 날짜 딥링크: `https://hlssuy555-sketch.github.io/homet-calendar/#d=2026-11-23` 처럼
  `#d=YYYY-MM-DD` 를 붙이면 그 날짜 상세 패널이 바로 열립니다(아침 알림 링크에 사용).
