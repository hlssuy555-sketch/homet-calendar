/* data.json과 같은 내용의 내장 사본 — fetch가 막힌 환경(file:// 등)에서 쓰입니다.
   tools/sync_data.py 로 data.json과 함께 갱신됩니다. 직접 수정하지 마세요. */
window.__HOMET_FALLBACK__ = {
  "start_date": "2026-11-23",
  "start_time": "07:00",
  "check_time": "08:00",
  "routine_name": "아침 7시 홈트 (추천 5일 루틴)",
  "equipment": [
    "풀업바",
    "풀업밴드",
    "바벨 (7kg 바 + 10kg 원판 2장, 최대 27kg)",
    "푸시업바"
  ],
  "equipment_chips": [
    "풀업바",
    "풀업밴드",
    "바벨 7kg / 27kg",
    "10kg 원판",
    "푸시업바",
    "맨몸"
  ],
  "weekly_plan": {
    "mon": "가슴·어깨·삼두",
    "tue": "등·이두",
    "wed": "하체·코어",
    "thu": "가슴·어깨·삼두",
    "fri": "등·하체",
    "sat": "휴식",
    "sun": "휴식"
  },
  "weekly_menu": {
    "mon": "push",
    "tue": "pull",
    "wed": "lower_core",
    "thu": "push",
    "fri": "pull_lower",
    "sat": "rest",
    "sun": "rest"
  },
  "menu_labels": {
    "push": [
      "가슴·어깨",
      "삼두"
    ],
    "pull": [
      "등",
      "이두"
    ],
    "lower_core": [
      "하체",
      "코어"
    ],
    "pull_lower": [
      "등",
      "하체"
    ],
    "rest": [
      "휴식"
    ]
  },
  "menus": {
    "push": {
      "title": "가슴·어깨·삼두",
      "goal": "미는 날",
      "duration": "25~30분",
      "items": [
        {
          "id": "push-floor-press",
          "name": "바벨 플로어 프레스",
          "equipment": "바벨 27kg",
          "sets": 4,
          "reps": "8~10회",
          "note": "바닥에 누워 팔꿈치 45°. 가슴 옆에서 위로 밀기"
        },
        {
          "id": "push-pushup-bar",
          "name": "푸시업바 푸시업",
          "equipment": "푸시업바",
          "sets": 3,
          "reps": "10~12회",
          "note": "손목 부담 없이 깊게. 좁게 잡으면 삼두"
        },
        {
          "id": "push-ohp",
          "name": "10kg 원판 숄더 프레스",
          "equipment": "10kg 원판",
          "sets": 3,
          "reps": "8~12회",
          "note": "원판을 양손으로 잡고 머리 위로. 부담되면 풀업밴드 숄더 프레스로"
        },
        {
          "id": "push-band-lateral",
          "name": "풀업밴드 사이드 레터럴 레이즈",
          "equipment": "풀업밴드",
          "sets": 3,
          "reps": "12~15회",
          "note": "밴드 밟고 양옆으로 들어올리기. 어깨 옆면"
        },
        {
          "id": "push-diamond",
          "name": "푸시업바 다이아몬드 푸시업",
          "equipment": "푸시업바",
          "sets": 3,
          "reps": "8~10회",
          "note": "양손을 가깝게. 삼두 집중"
        },
        {
          "id": "push-dead-hang",
          "name": "풀업바 매달리기",
          "equipment": "풀업바",
          "sets": 2,
          "reps": "30초",
          "note": "어깨·그립 마무리 스트레칭"
        }
      ]
    },
    "pull": {
      "title": "등·이두",
      "goal": "당기는 날",
      "duration": "25~30분",
      "items": [
        {
          "id": "pull-pullup",
          "name": "풀업 (밴드 보조 가능)",
          "equipment": "풀업바 + 풀업밴드",
          "sets": 4,
          "reps": "5~8회",
          "note": "가슴을 바에 붙인다는 느낌으로"
        },
        {
          "id": "pull-bent-row",
          "name": "바벨 벤트오버 로우",
          "equipment": "바벨 27kg",
          "sets": 4,
          "reps": "10회",
          "note": "허리 중립 유지, 팔이 아니라 등으로 당기기"
        },
        {
          "id": "pull-band-row",
          "name": "풀업밴드 시티드 로우",
          "equipment": "풀업밴드",
          "sets": 3,
          "reps": "12회",
          "note": "밴드를 발에 걸고 앉아서 당기기"
        },
        {
          "id": "pull-barbell-curl",
          "name": "바벨 컬 (7kg 빈 바)",
          "equipment": "바벨 7kg",
          "sets": 3,
          "reps": "12~15회",
          "note": "빈 바 7kg 고반복. 자극이 약하면 풀업밴드 컬 추가"
        },
        {
          "id": "pull-hammer-curl",
          "name": "풀업밴드 해머 컬",
          "equipment": "풀업밴드",
          "sets": 2,
          "reps": "12회",
          "note": "손바닥 마주보게. 이두 바깥쪽"
        }
      ]
    },
    "lower_core": {
      "title": "하체·코어",
      "goal": "상체 휴식하는 날",
      "duration": "25~30분",
      "items": [
        {
          "id": "lower-squat",
          "name": "바벨 백 스쿼트",
          "equipment": "바벨 27kg",
          "sets": 4,
          "reps": "10~12회",
          "note": "무릎과 발끝 같은 방향. 허벅지까지 앉기"
        },
        {
          "id": "lower-rdl",
          "name": "루마니안 데드리프트",
          "equipment": "바벨 27kg",
          "sets": 3,
          "reps": "10회",
          "note": "엉덩이 뒤로 빼며 햄스트링 늘어나는 느낌"
        },
        {
          "id": "lower-plate-lunge",
          "name": "10kg 원판 런지",
          "equipment": "10kg 원판",
          "sets": 3,
          "reps": "양발 10회",
          "note": "원판을 가슴 앞에 들고 한 발씩"
        },
        {
          "id": "lower-hip-thrust",
          "name": "바벨 힙 쓰러스트",
          "equipment": "바벨 27kg",
          "sets": 3,
          "reps": "12회",
          "note": "위에서 엉덩이 1초 조이기"
        },
        {
          "id": "lower-hanging-knee",
          "name": "풀업바 행잉 니 레이즈",
          "equipment": "풀업바",
          "sets": 3,
          "reps": "10회",
          "note": "복부 수축. 몸 흔들리지 않게"
        },
        {
          "id": "lower-plank",
          "name": "플랭크",
          "equipment": "맨몸",
          "sets": 3,
          "reps": "40초",
          "note": "허리 처지지 않게 일직선"
        }
      ]
    },
    "pull_lower": {
      "title": "등·하체",
      "goal": "주 2차 등·하체",
      "duration": "25~30분",
      "items": [
        {
          "id": "pl-pullup",
          "name": "풀업 (밴드 보조 가능)",
          "equipment": "풀업바 + 풀업밴드",
          "sets": 4,
          "reps": "5~8회",
          "note": "화요일보다 1회라도 더"
        },
        {
          "id": "pl-deadlift",
          "name": "바벨 데드리프트",
          "equipment": "바벨 27kg",
          "sets": 3,
          "reps": "8회",
          "note": "바를 몸 가까이. 등 펴고 일어나기"
        },
        {
          "id": "pl-goblet",
          "name": "10kg 원판 고블릿 스쿼트",
          "equipment": "10kg 원판",
          "sets": 3,
          "reps": "12회",
          "note": "원판을 가슴 앞에 안고 앉기"
        },
        {
          "id": "pl-row",
          "name": "바벨 벤트오버 로우",
          "equipment": "바벨 27kg",
          "sets": 3,
          "reps": "10회",
          "note": "수요일 하체 피로 오면 무게 줄여도 OK"
        },
        {
          "id": "pl-hanging-leg",
          "name": "풀업바 행잉 레그 레이즈",
          "equipment": "풀업바",
          "sets": 3,
          "reps": "8~10회",
          "note": "다리 곧게 들면 더 어려움"
        },
        {
          "id": "pl-face-pull",
          "name": "풀업밴드 페이스 풀",
          "equipment": "풀업밴드",
          "sets": 3,
          "reps": "15회",
          "note": "어깨 뒤쪽·자세 교정"
        }
      ]
    },
    "rest": {
      "title": "주말 휴식",
      "goal": "운동 쉬는 날",
      "duration": "휴식",
      "note": "토·일은 운동 쉬는 날이에요. 푹 쉬고 회복하세요!",
      "items": []
    }
  },
  "custom_periods": [
    {
      "id": "trip-2026-12",
      "from": "2026-12-07",
      "to": "2026-12-11",
      "weekdays_only": true,
      "label": "출장 주간",
      "phase_label": "출장 주간 · 가볍게",
      "plan_key": "custom",
      "short": [
        "푸시업",
        "스쿼트"
      ],
      "note": "출장 기간엔 운동보다 몸 푸는 느낌으로. 아침 출근 전이나 퇴근 후 10~15분.",
      "menu": {
        "title": "푸시업 · 스쿼트",
        "goal": "출장 스트레칭 루틴",
        "duration": "10~15분",
        "items": [
          {
            "id": "trip-pushup",
            "name": "푸시업",
            "equipment": "맨몸",
            "sets": 3,
            "reps": "10~12회",
            "note": "힘들면 무릎 대고 OK. 가슴·어깨 펴는 스트레칭 느낌으로"
          },
          {
            "id": "trip-squat",
            "name": "맨몸 스쿼트",
            "equipment": "맨몸",
            "sets": 3,
            "reps": "15회",
            "note": "깊이 욕심내지 말고 고관절·하체 푸는 느낌으로 천천히"
          }
        ]
      }
    },
    {
      "id": "bw-split-2026-12-push",
      "from": "2026-12-14",
      "to": "2026-12-18",
      "weekdays": [
        1,
        3,
        5
      ],
      "label": "맨몸 2분할 · 푸시업·하체",
      "phase_label": "맨몸 2분할 주간 · 푸시업·하체",
      "plan_key": "custom",
      "short": [
        "푸시업",
        "하체"
      ],
      "note": "출장 복귀 후 1주는 운동보다 몸 푸는 느낌으로. 아침 출근 전이나 퇴근 후 10~15분.",
      "menu": {
        "title": "푸시업 · 하체",
        "goal": "가벼운 맨몸 미는 날",
        "duration": "10~15분",
        "items": [
          {
            "id": "bwsplit-pushup",
            "name": "푸시업",
            "equipment": "맨몸",
            "sets": 3,
            "reps": "10~12회",
            "note": "힘들면 무릎 대고 OK. 가슴·어깨 펴는 느낌으로"
          },
          {
            "id": "bwsplit-push-squat",
            "name": "맨몸 스쿼트",
            "equipment": "맨몸",
            "sets": 3,
            "reps": "15회",
            "note": "깊이 욕심내지 말고 고관절·하체 푸는 느낌으로 천천히"
          }
        ]
      }
    },
    {
      "id": "bw-split-2026-12-pull",
      "from": "2026-12-14",
      "to": "2026-12-18",
      "weekdays": [
        2,
        4
      ],
      "label": "맨몸 2분할 · 턱걸이·하체",
      "phase_label": "맨몸 2분할 주간 · 턱걸이·하체",
      "plan_key": "custom",
      "short": [
        "턱걸이",
        "하체"
      ],
      "note": "출장 복귀 후 1주는 운동보다 몸 푸는 느낌으로. 아침 출근 전이나 퇴근 후 10~15분.",
      "menu": {
        "title": "턱걸이 · 하체",
        "goal": "가벼운 맨몸 당기는 날",
        "duration": "10~15분",
        "items": [
          {
            "id": "bwsplit-pullup",
            "name": "풀업 (밴드·네거티브)",
            "equipment": "풀업바 + 풀업밴드",
            "sets": 3,
            "reps": "3~6회",
            "note": "밴드 보조 또는 천천히 내려오기만 해도 OK"
          },
          {
            "id": "bwsplit-pull-squat",
            "name": "맨몸 스쿼트",
            "equipment": "맨몸",
            "sets": 3,
            "reps": "15회",
            "note": "깊이 욕심내지 말고 고관절·하체 푸는 느낌으로 천천히"
          }
        ]
      }
    }
  ],
  "records": {},
  "bodyweight_only_until": "2026-12-20",
  "bodyweight_menus": {
    "push": {
      "title": "가슴·어깨·삼두",
      "goal": "맨몸 미는 날",
      "duration": "20~25분",
      "items": [
        {
          "id": "bw-pushup",
          "name": "푸시업 (푸시업바)",
          "equipment": "맨몸",
          "sets": 4,
          "reps": "10~15회",
          "note": "무릎 대고 해도 OK. 손목은 푸시업바에"
        },
        {
          "id": "bw-pike",
          "name": "파이크 푸시업",
          "equipment": "맨몸",
          "sets": 3,
          "reps": "8~12회",
          "note": "엉덩이를 높이 올려 어깨로 밀기"
        },
        {
          "id": "bw-dips",
          "name": "의자 딥스",
          "equipment": "맨몸 (의자·침대 끝)",
          "sets": 3,
          "reps": "10~12회",
          "note": "팔꿈치 뒤로. 삼두 집중"
        },
        {
          "id": "bw-pushup-hold",
          "name": "푸시업 홀드",
          "equipment": "맨몸",
          "sets": 2,
          "reps": "20~30초",
          "note": "중간 지점에서 버티기"
        },
        {
          "id": "bw-shoulder-tap",
          "name": "플랭크 숄더 탭",
          "equipment": "맨몸",
          "sets": 3,
          "reps": "양손 20회",
          "note": "골반 흔들리지 않게"
        }
      ]
    },
    "pull": {
      "title": "등·이두",
      "goal": "맨몸 당기는 날",
      "duration": "20~25분",
      "items": [
        {
          "id": "bw-pullup-assist",
          "name": "밴드·네거티브 풀업",
          "equipment": "풀업바 + 풀업밴드",
          "sets": 4,
          "reps": "3~6회",
          "note": "밴드 보조 또는 천천히 내려오기만 해도 OK"
        },
        {
          "id": "bw-dead-hang",
          "name": "데드행 매달리기",
          "equipment": "풀업바",
          "sets": 3,
          "reps": "20~30초",
          "note": "어깨가 귀에 붙지 않게"
        },
        {
          "id": "bw-band-row",
          "name": "풀업밴드 시티드 로우",
          "equipment": "풀업밴드",
          "sets": 3,
          "reps": "12~15회",
          "note": "바닥에 앉아 발바닥에 밴드 걸고 배꼽 쪽으로 당기기"
        },
        {
          "id": "bw-superman-ytw",
          "name": "슈퍼맨 Y-T-W",
          "equipment": "맨몸",
          "sets": 3,
          "reps": "각 10회",
          "note": "엎드려 팔을 Y·T·W 모양으로"
        },
        {
          "id": "bw-towel-curl",
          "name": "수건 이두 컬",
          "equipment": "맨몸 (수건·문틀)",
          "sets": 2,
          "reps": "12회",
          "note": "수건을 발로 밟고 당기며 버티기"
        }
      ]
    },
    "lower_core": {
      "title": "하체·코어",
      "goal": "상체 쉬는 날",
      "duration": "20~25분",
      "items": [
        {
          "id": "bw-squat",
          "name": "맨몸 스쿼트",
          "equipment": "맨몸",
          "sets": 4,
          "reps": "15~20회",
          "note": "허벅지가 바닥과 평행까지. 자세 먼저"
        },
        {
          "id": "bw-reverse-lunge",
          "name": "리버스 런지",
          "equipment": "맨몸",
          "sets": 3,
          "reps": "양발 10회",
          "note": "뒤로 딛고 내려가기. 무릎 흔들리지 않게"
        },
        {
          "id": "bw-glute-bridge",
          "name": "글루트 브릿지",
          "equipment": "맨몸",
          "sets": 3,
          "reps": "15~20회",
          "note": "위에서 엉덩이 1초 조이기"
        },
        {
          "id": "bw-calf-raise",
          "name": "카프 레이즈",
          "equipment": "맨몸",
          "sets": 3,
          "reps": "20회",
          "note": "발끝으로 천천히 올라갔다 내려오기"
        },
        {
          "id": "bw-plank",
          "name": "플랭크",
          "equipment": "맨몸",
          "sets": 3,
          "reps": "30~40초",
          "note": "허리 처지지 않게 일직선"
        },
        {
          "id": "bw-leg-raise",
          "name": "레그 레이즈",
          "equipment": "맨몸",
          "sets": 3,
          "reps": "12회",
          "note": "허리 들뜨지 않게 천천히"
        }
      ]
    },
    "pull_lower": {
      "title": "등·하체",
      "goal": "2차 등·하체 (맨몸)",
      "duration": "20~25분",
      "items": [
        {
          "id": "bw-pullup-assist2",
          "name": "밴드 보조 풀업",
          "equipment": "풀업바 + 풀업밴드",
          "sets": 3,
          "reps": "3~6회",
          "note": "2~3세트만 해도 충분"
        },
        {
          "id": "bw-squat2",
          "name": "맨몸 스쿼트",
          "equipment": "맨몸",
          "sets": 3,
          "reps": "15~20회",
          "note": "수요일보다 살짝 가볍게"
        },
        {
          "id": "bw-reverse-lunge2",
          "name": "리버스 런지",
          "equipment": "맨몸",
          "sets": 3,
          "reps": "양발 8~10회",
          "note": "균형 잡히면 더 천천히"
        },
        {
          "id": "bw-superman",
          "name": "슈퍼맨 백 익스텐션",
          "equipment": "맨몸",
          "sets": 3,
          "reps": "12회",
          "note": "등·엉덩이를 동시에 조이기"
        },
        {
          "id": "bw-good-morning",
          "name": "맨몸 굿모닝",
          "equipment": "맨몸",
          "sets": 3,
          "reps": "15회",
          "note": "엉덩이 뒤로, 등은 곧게"
        },
        {
          "id": "bw-plank2",
          "name": "플랭크",
          "equipment": "맨몸",
          "sets": 2,
          "reps": "40초",
          "note": "마무리 코어"
        }
      ]
    },
    "rest": {
      "title": "주말 휴식",
      "goal": "운동 쉬는 날",
      "duration": "휴식",
      "note": "토·일은 운동 쉬는 날이에요. 푹 쉬고 회복하세요!",
      "items": []
    }
  }
};
