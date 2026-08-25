/**
 * Kins Diagnosis System - Default Dataset & Configuration
 * 2026.07 Update
 */

const DEFAULT_SCORING_RULES = {
  version: "2026.07 v2.1",
  twoScale: {
    Y: 3,
    N: -1
  },
  fiveScale: {
    daily: 3,     // 매일
    often: 2,     // 자주
    normal: 1,    // 보통
    rarely: 0,    // 가끔
    never: -1     // 전혀
  },
  thresholds: {
    caseA: -3,    // 총점 <= -3
    caseBMin: -2, // 총점 -2 ~ +6
    caseBMax: 6,
    caseC: 7      // 총점 >= +7
  },
  tieBreakStrategy: "priority", // 'priority' (T1 > T2 > T3) or 'highest_single'
  headerTemplate: "[이름]님, 당신의 신호는 [type] 쪽에 가까워요",
  metaAdReviewPassed: true
};

const DEFAULT_CATEGORIES = [
  {
    id: 1,
    code: "01",
    name: "피부",
    desc: "피부 표면 안색, 탄력, 색소 및 트러블 복합 신호 진단",
    icon: "sparkles",
    questions: [
      { id: 1, label: "Q1", text: "피부 톤이 칙칙하고 안색이 어두워 보이나요?", meaning: "표면 색 변화" },
      { id: 2, label: "Q2", text: "피부 탄력이 떨어지고 늘어짐이 느껴지나요?", meaning: "피부 탄력" },
      { id: 3, label: "Q3", text: "얼굴에 붉은기나 홍조, 열감이 자주 오르나요?", meaning: "호르몬·염증 반응" },
      { id: 4, label: "Q4", text: "턱선이나 얼굴 윤곽이 무너지는 느낌이 드나요?", meaning: "체형·윤곽 탄력" },
      { id: 5, label: "Q5", text: "기미, 잡티, 색소 침착이 눈에 띄게 증가했나요?", meaning: "색소·염증 신호" }
    ],
    types: [
      {
        typeCode: "S",
        name: "피부 안정형",
        categoryClass: "stable",
        mappedQuestions: [],
        meaning: "신호 없음",
        condition: "총점 ≤ -3 (모든 문항 N에 가까움)",
        color: "#10B981",
        metaAdCopy: "피부 밸런스가 안정적으로 유지되고 있어요.",
        complianceNotes: "심의 통과 완료 (비의료적 웰니스 표현)"
      },
      {
        typeCode: "T1",
        name: "칙칙안색형",
        categoryClass: "matching",
        mappedQuestions: [1],
        meaning: "표면 색 변화",
        condition: "총점 -2 ~ +6 + Q1 매칭 점수 최대 (최대 +3)",
        color: "#6366F1",
        metaAdCopy: "피부 톤과 맑기 신호에 집중 케어가 필요해요.",
        complianceNotes: "심의 통과 완료 (8자 이내)"
      },
      {
        typeCode: "T2",
        name: "탄력저하형",
        categoryClass: "matching",
        mappedQuestions: [2, 4],
        meaning: "탄력·체형",
        condition: "총점 -2 ~ +6 + Q2, Q4 매칭 점수 최대 (최대 +6)",
        color: "#F59E0B",
        metaAdCopy: "콜라겐 밀도와 탄력 회복 신호가 감지되었어요.",
        complianceNotes: "심의 통과 완료 (8자 이내)"
      },
      {
        typeCode: "T3",
        name: "홍조색소형",
        categoryClass: "matching",
        mappedQuestions: [3, 5],
        meaning: "호르몬·염증",
        condition: "총점 -2 ~ +6 + Q3, Q5 매칭 점수 최대 (최대 +6)",
        color: "#06B6D4",
        metaAdCopy: "온도 반응과 붉은기 진정 관리가 핵심이에요.",
        complianceNotes: "심의 통과 완료 (8자 이내)"
      },
      {
        typeCode: "C",
        name: "복합트러블형",
        categoryClass: "complex",
        mappedQuestions: [],
        meaning: "다중 신호",
        condition: "총점 ≥ +7 (3문항 이상 Y 수준의 신호)",
        color: "#F43F5E",
        metaAdCopy: "여러 피부 신호가 동시에 나타나는 복합 단계예요.",
        complianceNotes: "심의 통과 완료"
      }
    ]
  },
  {
    id: 2,
    code: "02",
    name: "수면",
    desc: "입면 난이도, 새벽 각성, 수면의 질 및 체온 변동 진단",
    icon: "moon",
    questions: [
      { id: 1, label: "Q1", text: "잠들기 전 몸에 열감이 느껴지거나 답답한가요?", meaning: "열감·체온" },
      { id: 2, label: "Q2", text: "새벽 2~4시경 자꾸 깨어나서 다시 자기 힘든가요?", meaning: "새벽 각성" },
      { id: 3, label: "Q3", text: "작은 소리에도 쉽게 깨고 깊은 잠을 못 자나요?", meaning: "얕은 잠" },
      { id: 4, label: "Q4", text: "충분히 자도 아침에 머리가 무겁고 피곤한가요?", meaning: "수면 회복력" },
      { id: 5, label: "Q5", text: "밤에 땀이 나거나 가슴 두근거림으로 수면을 방해받나요?", meaning: "체온 조절 이상" }
    ],
    types: [
      {
        typeCode: "S",
        name: "수면 양호형",
        categoryClass: "stable",
        mappedQuestions: [],
        meaning: "신호 없음",
        condition: "총점 ≤ -3 (모든 문항 N에 가까움)",
        color: "#10B981",
        metaAdCopy: "건강하고 규칙적인 수면 리듬을 유지하고 있어요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "T1",
        name: "새벽각성형",
        categoryClass: "matching",
        mappedQuestions: [2],
        meaning: "새벽 각성",
        condition: "총점 -2 ~ +6 + Q2 매칭 점수 최대 (최대 +3)",
        color: "#6366F1",
        metaAdCopy: "새벽 간 대사 및 멜라토닌 리듬 리셋이 필요해요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "T2",
        name: "얕은수면형",
        categoryClass: "matching",
        mappedQuestions: [3],
        meaning: "얕은 잠",
        condition: "총점 -2 ~ +6 + Q3 매칭 점수 최대 (최대 +3)",
        color: "#F59E0B",
        metaAdCopy: "깊은 비렘수면 단계 진입을 돕는 이완 케어가 필요해요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "T3",
        name: "열감불면형",
        categoryClass: "matching",
        mappedQuestions: [1, 5],
        meaning: "열감·체온",
        condition: "총점 -2 ~ +6 + Q1, Q5 매칭 점수 최대 (최대 +6)",
        color: "#06B6D4",
        metaAdCopy: "수면 중 체온 상승을 낮추는 쿨링 솔루션이 권장돼요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "C",
        name: "종합불면형",
        categoryClass: "complex",
        mappedQuestions: [],
        meaning: "다중 신호",
        condition: "총점 ≥ +7 (3문항 이상 Y 수준의 신호)",
        color: "#F43F5E",
        metaAdCopy: "수면 패턴 전반에 대한 복합 리셋이 필요한 상태예요.",
        complianceNotes: "심의 통과 완료"
      }
    ]
  },
  {
    id: 3,
    code: "03",
    name: "근육 감소 & 체형 변화",
    desc: "악력, 근육량 유지, 운동 후 회복 및 복부·골반 체형 변화 진단",
    icon: "activity",
    questions: [
      { id: 1, label: "Q1", text: "운동을 해도 예전처럼 근육이 잘 붙지 않나요?", meaning: "근육 합성 저하" },
      { id: 2, label: "Q2", text: "계단을 오르거나 가벼운 걷기에도 금방 다리가 피로한가요?", meaning: "하체 근지구력" },
      { id: 3, label: "Q3", text: "병뚜껑을 따거나 무거운 물건을 들 때 손아귀 힘이 빠지나요?", meaning: "팔 근력·악력" },
      { id: 4, label: "Q4", text: "체중 변화는 없는데 허리둘레와 복부 군살이 늘어났나요?", meaning: "복부 체형 변화" },
      { id: 5, label: "Q5", text: "엉덩이나 허벅지 볼륨이 줄고 체형이 둔해진 느낌인가요?", meaning: "골반·둔근 위축" }
    ],
    types: [
      {
        typeCode: "S",
        name: "근육 건강형",
        categoryClass: "stable",
        mappedQuestions: [],
        meaning: "신호 없음",
        condition: "총점 ≤ -3 (모든 문항 N에 가까움)",
        color: "#10B981",
        metaAdCopy: "적절한 근육량과 신체 탄력을 잘 유지하고 있어요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "T1",
        name: "악력저하형",
        categoryClass: "matching",
        mappedQuestions: [3],
        meaning: "팔 근력",
        condition: "총점 -2 ~ +6 + Q3 매칭 점수 최대 (최대 +3)",
        color: "#6366F1",
        metaAdCopy: "말초 근력 보강과 단백질 흡수율 관리가 필요해요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "T2",
        name: "근육저성장형",
        categoryClass: "matching",
        mappedQuestions: [1, 2],
        meaning: "운동 효율",
        condition: "총점 -2 ~ +6 + Q1, Q2 매칭 점수 최대 (최대 +6)",
        color: "#F59E0B",
        metaAdCopy: "근합성 아미노산 대사와 회복 지원이 필요해요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "T3",
        name: "체형변화형",
        categoryClass: "matching",
        mappedQuestions: [4, 5],
        meaning: "골반·복부",
        condition: "총점 -2 ~ +6 + Q4, Q5 매칭 점수 최대 (최대 +6)",
        color: "#06B6D4",
        metaAdCopy: "코어 근육군과 신체 밸런스 재정렬이 권장돼요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "C",
        name: "근감소진행형",
        categoryClass: "complex",
        mappedQuestions: [],
        meaning: "다중 신호",
        condition: "총점 ≥ +7 (3문항 이상 Y 수준의 신호)",
        color: "#F43F5E",
        metaAdCopy: "전신 근육량과 골격근 보호를 위한 집중 영양 플랜이 요구돼요.",
        complianceNotes: "심의 통과 완료"
      }
    ]
  },
  {
    id: 4,
    code: "04",
    name: "부종 & 붓기",
    desc: "얼굴 부기, 하지 순환 장애, 전신 수분 저류 현상 진단",
    icon: "droplet",
    questions: [
      { id: 1, label: "Q1", text: "아침에 일어났을 때 눈가나 얼굴이 심하게 붓나요?", meaning: "얼굴 부종" },
      { id: 2, label: "Q2", text: "오후나 저녁이 되면 다리와 발목이 땡땡해지며 신발이 끼나요?", meaning: "하체 순환" },
      { id: 3, label: "Q3", text: "짠 음식을 조금만 먹어도 다음 날 체중이 급증하고 붓나요?", meaning: "전해질 수분축적" },
      { id: 4, label: "Q4", text: "반지나 양말 자국이 피부에 남아 10분 이상 지속되나요?", meaning: "피하 부종" },
      { id: 5, label: "Q5", text: "손발 끝이 자주 차고 전신이 무겁고 부어있는 느낌인가요?", meaning: "산소·림프 순환" }
    ],
    types: [
      {
        typeCode: "S",
        name: "부종 진정형",
        categoryClass: "stable",
        mappedQuestions: [],
        meaning: "신호 없음",
        condition: "총점 ≤ -3 (모든 문항 N에 가까움)",
        color: "#10B981",
        metaAdCopy: "체내 수분 배출과 순환 대사가 원활합니다.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "T1",
        name: "얼굴부종형",
        categoryClass: "matching",
        mappedQuestions: [1, 4],
        meaning: "얼굴·전신",
        condition: "총점 -2 ~ +6 + Q1, Q4 매칭 점수 최대 (최대 +6)",
        color: "#6366F1",
        metaAdCopy: "상체 림프 순환 및 야간 수분 정체 완화가 필요해요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "T2",
        name: "하체부종형",
        categoryClass: "matching",
        mappedQuestions: [2],
        meaning: "다리 부종",
        condition: "총점 -2 ~ +6 + Q2 매칭 점수 최대 (최대 +3)",
        color: "#F59E0B",
        metaAdCopy: "하지 정맥 순환 및 정체된 혈류 개선이 중요해요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "T3",
        name: "수분축적형",
        categoryClass: "matching",
        mappedQuestions: [3, 5],
        meaning: "전해질·산소·전신부종",
        condition: "총점 -2 ~ +6 + Q3, Q5 매칭 점수 최대 (최대 +6)",
        color: "#06B6D4",
        metaAdCopy: "나트륨-칼륨 밸런스 및 세포외액 순환이 핵심이에요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "C",
        name: "전신부종형",
        categoryClass: "complex",
        mappedQuestions: [],
        meaning: "다중 신호",
        condition: "총점 ≥ +7 (3문항 이상 Y 수준의 신호)",
        color: "#F43F5E",
        metaAdCopy: "림프계 전반의 배출력 정상화를 위한 복합 솔루션이 권장돼요.",
        complianceNotes: "심의 통과 완료"
      }
    ]
  },
  {
    id: 5,
    code: "05",
    name: "피로 & 에너지 저하",
    desc: "카페인 의존도, 코티솔 부신 피로, 만성 면역 및 갑상선 저하 진단",
    icon: "battery-charging",
    questions: [
      { id: 1, label: "Q1", text: "커피나 고카페인 음료를 마시지 않으면 일상 유지가 어렵나요?", meaning: "카페인 의존" },
      { id: 2, label: "Q2", text: "오후 3~4시경 급격히 무기력해지고 단 음식이 당기나요?", meaning: "코티솔 변동" },
      { id: 3, label: "Q3", text: "주말에 몰아 자도 만성적인 피로가 해소되지 않나요?", meaning: "만성 피로" },
      { id: 4, label: "Q4", text: "아침에 침대에서 일어나는 것 자체가 극심하게 힘든가요?", meaning: "부신 스트레스" },
      { id: 5, label: "Q5", text: "감기나 구내염 등 면역 저하 신호가 자주 나타나나요?", meaning: "면역·갑상선 기능" }
    ],
    types: [
      {
        typeCode: "S",
        name: "에너지 충전형",
        categoryClass: "stable",
        mappedQuestions: [],
        meaning: "신호 없음",
        condition: "총점 ≤ -3 (모든 문항 N에 가까움)",
        color: "#10B981",
        metaAdCopy: "생체 활력과 에너지 생성 대사가 활발합니다.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "T1",
        name: "카페인의존형",
        categoryClass: "matching",
        mappedQuestions: [1],
        meaning: "카페인",
        condition: "총점 -2 ~ +6 + Q1 매칭 점수 최대 (최대 +3)",
        color: "#6366F1",
        metaAdCopy: "천연 아답토겐을 통한 카페인 디톡스가 필요해요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "T2",
        name: "부신피로형",
        categoryClass: "matching",
        mappedQuestions: [2, 4],
        meaning: "코티솔",
        condition: "총점 -2 ~ +6 + Q2, Q4 매칭 점수 최대 (최대 +6)",
        color: "#F59E0B",
        metaAdCopy: "코티솔 호르몬 리듬 안정화와 비타민B군 보충이 필요해요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "T3",
        name: "만성피로형",
        categoryClass: "matching",
        mappedQuestions: [3, 5],
        meaning: "면역·갑상선",
        condition: "총점 -2 ~ +6 + Q3, Q5 매칭 점수 최대 (최대 +6)",
        color: "#06B6D4",
        metaAdCopy: "미토콘드리아 ATP 생성과 항산화 방어력 강화가 중요해요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "C",
        name: "번아웃누적형",
        categoryClass: "complex",
        mappedQuestions: [],
        meaning: "다중 신호",
        condition: "총점 ≥ +7 (3문항 이상 Y 수준의 신호)",
        color: "#F43F5E",
        metaAdCopy: "에너지 생성 경로 전반이 고갈된 복합 피로 상태예요.",
        complianceNotes: "심의 통과 완료"
      }
    ]
  },
  {
    id: 6,
    code: "06",
    name: "탈모 & 모발 변화",
    desc: "모발 굵기 저하, 정수리·가르마 밀도 감소, 두피 순환 저하 진단",
    icon: "wind",
    questions: [
      { id: 1, label: "Q1", text: "샴푸 시 혹은 빗질 시 빠지는 모발 수가 눈에 띄게 늘었나요?", meaning: "휴지기 탈모" },
      { id: 2, label: "Q2", text: "모발에 힘이 없고 가늘어져 헤어 볼륨이 쉽게 죽나요?", meaning: "모발 가늘어짐" },
      { id: 3, label: "Q3", text: "두피에 열감이 있거나 가려움, 각질이 자주 생기나요?", meaning: "두피 순환·염증" },
      { id: 4, label: "Q4", text: "정수리나 가르마 부위가 넓어지고 두피가 훤히 비치나요?", meaning: "정수리 탈모" },
      { id: 5, label: "Q5", text: "헤어라인이 뒤로 밀리거나 M자 형태 변화가 느껴지나요?", meaning: "패턴 탈모" }
    ],
    types: [
      {
        typeCode: "S",
        name: "모발 건강형",
        categoryClass: "stable",
        mappedQuestions: [],
        meaning: "신호 없음",
        condition: "총점 ≤ -3 (모든 문항 N에 가까움)",
        color: "#10B981",
        metaAdCopy: "풍성하고 건강한 모주기를 잘 유지하고 있어요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "T1",
        name: "볼륨감소형",
        categoryClass: "matching",
        mappedQuestions: [2],
        meaning: "모발 가늘어짐",
        condition: "총점 -2 ~ +6 + Q2 매칭 점수 최대 (최대 +3)",
        color: "#6366F1",
        metaAdCopy: "모근 케라틴 단백질 공급과 탄력 보강이 필요해요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "T2",
        name: "정수리탈모형",
        categoryClass: "matching",
        mappedQuestions: [4, 5],
        meaning: "부분 탈모",
        condition: "총점 -2 ~ +6 + Q4, Q5 매칭 점수 최대 (최대 +6)",
        color: "#F59E0B",
        metaAdCopy: "두피 국소 모낭 영양 집중 전달이 필요해요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "T3",
        name: "수면부족탈모형",
        categoryClass: "matching",
        mappedQuestions: [1, 3],
        meaning: "순환·수면 부족",
        condition: "총점 -2 ~ +6 + Q1, Q3 매칭 점수 최대 (최대 +6)",
        color: "#06B6D4",
        metaAdCopy: "두피 열감 완화 및 스트레스 완화 케어가 요구돼요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "C",
        name: "복합탈모형",
        categoryClass: "complex",
        mappedQuestions: [],
        meaning: "다중 신호",
        condition: "총점 ≥ +7 (3문항 이상 Y 수준의 신호)",
        color: "#F43F5E",
        metaAdCopy: "모낭 밀도와 두피 환경의 토탈 케어가 필요한 상태예요.",
        complianceNotes: "심의 통과 완료"
      }
    ]
  },
  {
    id: 7,
    code: "07",
    name: "혈당 변동 & 식욕 조절",
    desc: "식후 급격한 식곤증, 탄수화물 폭식 갈망, 인슐린 저항 신호 진단",
    icon: "trending-up",
    questions: [
      { id: 1, label: "Q1", text: "식사 후 급격한 졸음이나 멍해지는 식곤증이 심한가요?", meaning: "식후 급격 혈당변동" },
      { id: 2, label: "Q2", text: "단 음식이나 빵, 면 등 정제 탄수화물을 끊기 힘든가요?", meaning: "당 스파이크 갈망" },
      { id: 3, label: "Q3", text: "식사를 탄수화물 위주로 먼저 먹는 습관이 있나요?", meaning: "식사 순서 습관" },
      { id: 4, label: "Q4", text: "공복 시 손떨림이나 어지러움, 극심한 짜증이 나나요?", meaning: "반동성 저혈당" },
      { id: 5, label: "Q5", text: "배가 불러도 무의식적으로 간식을 계속 찾게 되나요?", meaning: "렙틴·인슐린 저항" }
    ],
    types: [
      {
        typeCode: "S",
        name: "혈당 안정형",
        categoryClass: "stable",
        mappedQuestions: [],
        meaning: "신호 없음",
        condition: "총점 ≤ -3 (모든 문항 N에 가까움)",
        color: "#10B981",
        metaAdCopy: "혈당 스파이크 없이 고른 인슐린 반응을 유지 중이에요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "T1",
        name: "식후혈당형",
        categoryClass: "matching",
        mappedQuestions: [1],
        meaning: "식곤증",
        condition: "총점 -2 ~ +6 + Q1 매칭 점수 최대 (최대 +3)",
        color: "#6366F1",
        metaAdCopy: "식후 혈당 상승 완만화 및 소화 흡수 속도 조절이 필요해요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "T2",
        name: "혈당습관형",
        categoryClass: "matching",
        mappedQuestions: [3],
        meaning: "식사 순서",
        condition: "총점 -2 ~ +6 + Q3 매칭 점수 최대 (최대 +3)",
        color: "#F59E0B",
        metaAdCopy: "식이섬유 우선 섭취 및 식이 패턴 리셋이 권장돼요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "T3",
        name: "혈당불안정형",
        categoryClass: "matching",
        mappedQuestions: [2, 4, 5],
        meaning: "인슐린 저항",
        condition: "총점 -2 ~ +6 + Q2, Q4, Q5 매칭 점수 최대 (최대 +9)",
        color: "#06B6D4",
        metaAdCopy: "인슐린 민감도 개선과 세포 에너지 대사 케어가 필요해요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "C",
        name: "혈당롤러코스터형",
        categoryClass: "complex",
        mappedQuestions: [],
        meaning: "다중 신호",
        condition: "총점 ≥ +7 (3문항 이상 Y 수준의 신호)",
        color: "#F43F5E",
        metaAdCopy: "혈당 변동 폭이 매우 큰 다중 스파이크 상태예요.",
        complianceNotes: "심의 통과 완료"
      }
    ]
  },
  {
    id: 8,
    code: "08",
    name: "감정 기복 & 번아웃",
    desc: "신경 과민, 급격한 감정 기복, 정서적 고갈 및 도파민 소진 진단",
    icon: "smile",
    questions: [
      { id: 1, label: "Q1", text: "사소한 일에도 쉽게 짜증이나 화가 나거나 눈물이 나나요?", meaning: "정서 과민·화" },
      { id: 2, label: "Q2", text: "답답함이 느껴지고 사람들과의 대화가 부담스러워 피하게 되나요?", meaning: "정서적 단절" },
      { id: 3, label: "Q3", text: "해야 할 일 앞에서 막막하고 가슴이 조여오는 느낌이 드나요?", meaning: "급성 번아웃" },
      { id: 4, label: "Q4", text: "평소 즐기던 취미나 활동에도 아무런 흥미가 느껴지지 않나요?", meaning: "도파민 고갈" },
      { id: 5, label: "Q5", text: "하루 종일 무기력하여 멍하니 누워있는 시간이 길어졌나요?", meaning: "만성 무기력" }
    ],
    types: [
      {
        typeCode: "S",
        name: "감정 평온형",
        categoryClass: "stable",
        mappedQuestions: [],
        meaning: "신호 없음",
        condition: "총점 ≤ -3 (모든 문항 N에 가까움)",
        color: "#10B981",
        metaAdCopy: "마음의 균형과 스트레스 회복탄력성이 우수합니다.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "T1",
        name: "감정과민형",
        categoryClass: "matching",
        mappedQuestions: [1],
        meaning: "화·눈물",
        condition: "총점 -2 ~ +6 + Q1 매칭 점수 최대 (최대 +3)",
        color: "#6366F1",
        metaAdCopy: "세로토닌-GABA 신경 전달 균형 유지가 도움돼요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "T2",
        name: "번아웃형",
        categoryClass: "matching",
        mappedQuestions: [2, 3],
        meaning: "답답·단절",
        condition: "총점 -2 ~ +6 + Q2, Q3 매칭 점수 최대 (최대 +6)",
        color: "#F59E0B",
        metaAdCopy: "마음의 휴식과 신경 긴장 이완 루틴이 필요해요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "T3",
        name: "무기력형",
        categoryClass: "matching",
        mappedQuestions: [4, 5],
        meaning: "도파민 고갈",
        condition: "총점 -2 ~ +6 + Q4, Q5 매칭 점수 최대 (최대 +6)",
        color: "#06B6D4",
        metaAdCopy: "도파민 회로 활성화와 긍정적 일상 자극이 요구돼요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "C",
        name: "복합번아웃형",
        categoryClass: "complex",
        mappedQuestions: [],
        meaning: "다중 신호",
        condition: "총점 ≥ +7 (3문항 이상 Y 수준의 신호)",
        color: "#F43F5E",
        metaAdCopy: "정서적·신체적 에너지가 동시에 고갈된 복합 단계예요.",
        complianceNotes: "심의 통과 완료"
      }
    ]
  },
  {
    id: 9,
    code: "09",
    name: "소화",
    desc: "장-뇌 축 신경성 트러블, 장 연동 운동 저하, 마이크로바이옴 불균형 진단",
    icon: "shield",
    questions: [
      { id: 1, label: "Q1", text: "식사량이 적거나 충분한데도 배변 활동이 원활하지 않나요?", meaning: "장 연동 저하" },
      { id: 2, label: "Q2", text: "아랫배가 묵직하고 가스가 차서 더부룩함이 잦은가요?", meaning: "복부 팽만·가스" },
      { id: 3, label: "Q3", text: "기름진 음식이나 유제품을 먹으면 장이 민감하게 반응하나요?", meaning: "유익균 불균형" },
      { id: 4, label: "Q4", text: "긴장하거나 스트레스를 받으면 곧바로 복통이나 설사가 오나요?", meaning: "장-뇌 축 과민" },
      { id: 5, label: "Q5", text: "묽은 변과 단단한 변이 불규칙하게 반복되나요?", meaning: "배변 패턴 불안정" }
    ],
    types: [
      {
        typeCode: "S",
        name: "장 건강형",
        categoryClass: "stable",
        mappedQuestions: [],
        meaning: "신호 없음",
        condition: "총점 ≤ -3 (모든 문항 N에 가까움)",
        color: "#10B981",
        metaAdCopy: "장내 미생물 생태계와 소화 리듬이 원활합니다.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "T1",
        name: "스트레스장형",
        categoryClass: "matching",
        mappedQuestions: [4],
        meaning: "장-뇌 축",
        condition: "총점 -2 ~ +6 + Q4 매칭 점수 최대 (최대 +3)",
        color: "#6366F1",
        metaAdCopy: "자율신경계 안정화와 장 점막 보호 케어가 필요해요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "T2",
        name: "장운동저하형",
        categoryClass: "matching",
        mappedQuestions: [1, 2],
        meaning: "변비·갑상선",
        condition: "총점 -2 ~ +6 + Q1, Q2 매칭 점수 최대 (최대 +6)",
        color: "#F59E0B",
        metaAdCopy: "장 연동 운동 활성화 및 수용성 식이섬유 공급이 필요해요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "T3",
        name: "장불균형형",
        categoryClass: "matching",
        mappedQuestions: [3, 5],
        meaning: "균 다양성",
        condition: "총점 -2 ~ +6 + Q3, Q5 매칭 점수 최대 (최대 +6)",
        color: "#06B6D4",
        metaAdCopy: "프로바이오틱스 균총 다양성 확보와 장벽 강화가 핵심이에요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "C",
        name: "장트러블형",
        categoryClass: "complex",
        mappedQuestions: [],
        meaning: "다중 신호",
        condition: "총점 ≥ +7 (3문항 이상 Y 수준의 신호)",
        color: "#F43F5E",
        metaAdCopy: "장내 환경 전반에 걸친 복합 정화 솔루션이 권장돼요.",
        complianceNotes: "심의 통과 완료"
      }
    ]
  },
  {
    id: 10,
    code: "10",
    name: "복부지방 증가",
    desc: "내장지방 축적, 식사 패턴 불균형, 인슐린 저항성 복부 비만 진단",
    icon: "target",
    questions: [
      { id: 1, label: "Q1", text: "팔다리에 비해 유독 아랫배와 허리둘레만 집중적으로 찌나요?", meaning: "체형 불균형" },
      { id: 2, label: "Q2", text: "식사 후 아랫배가 단단하게 팽창하며 지방이 잡히나요?", meaning: "내장지방 축적" },
      { id: 3, label: "Q3", text: "체중 감량을 시도해도 복부 살은 가장 늦게 빠지나요?", meaning: "복부 지방 고착" },
      { id: 4, label: "Q4", text: "야식이나 불규칙한 식사 패턴이 잦은가요?", meaning: "식사 리듬 불균형" },
      { id: 5, label: "Q5", text: "식사 시 탄수화물(밥/빵/면)을 먼저 급하게 먹는 편인가요?", meaning: "식사 순서·속도" }
    ],
    types: [
      {
        typeCode: "S",
        name: "복부 안정형",
        categoryClass: "stable",
        mappedQuestions: [],
        meaning: "신호 없음",
        condition: "총점 ≤ -3 (모든 문항 N에 가까움)",
        color: "#10B981",
        metaAdCopy: "내장지방 비율과 복부 둘레가 건강하게 관리되고 있어요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "T1",
        name: "복부집중형",
        categoryClass: "matching",
        mappedQuestions: [3, 5],
        meaning: "복부 집중",
        condition: "총점 -2 ~ +6 + Q3, Q5 매칭 점수 최대 (최대 +6)",
        color: "#6366F1",
        metaAdCopy: "국소 지방 연소 대사 촉진이 필요해요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "T2",
        name: "식습관변화형",
        categoryClass: "matching",
        mappedQuestions: [5], // 原本 엑셀 기준 (Q5)
        meaning: "식사 순서",
        condition: "총점 -2 ~ +6 + Q5 매칭 점수 최대 (최대 +3)",
        color: "#F59E0B",
        metaAdCopy: "혈당 안정형 식사 순서 교정이 요구돼요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "T3",
        name: "인슐린저항형",
        categoryClass: "matching",
        mappedQuestions: [1, 2],
        meaning: "인슐린 변동",
        condition: "총점 -2 ~ +6 + Q1, Q2 매칭 점수 최대 (최대 +6)",
        color: "#06B6D4",
        metaAdCopy: "인슐린 저항성 완화 및 복부 지방 분해 지원이 중요해요.",
        complianceNotes: "심의 통과 완료"
      },
      {
        typeCode: "C",
        name: "복합복부형",
        categoryClass: "complex",
        mappedQuestions: [],
        meaning: "다중 신호",
        condition: "총점 ≥ +7 (3문항 이상 Y 수준의 신호)",
        color: "#F43F5E",
        metaAdCopy: "대사 리듬과 복부 내장지방의 동시 리셋이 필요한 단계예요.",
        complianceNotes: "심의 통과 완료"
      }
    ]
  }
];

if (typeof window !== "undefined") {
  window.DEFAULT_SCORING_RULES = DEFAULT_SCORING_RULES;
  window.DEFAULT_CATEGORIES = DEFAULT_CATEGORIES;
}
