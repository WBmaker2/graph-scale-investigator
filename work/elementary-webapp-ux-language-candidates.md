# Learner Text Inventory

- Root: `/Volumes/ External Drive 256G/Dev2/z-ai/graph-scale-investigator`
- Files scanned: `28`
- Candidates: `730`
- Status: `triage only`; not a grade-level certification or automatic rewrite.

## Candidate strings

| Source | Surface | Text | Role hints | Review signals |
| --- | --- | --- | --- | --- |
| index.html:9:16 | text | 그래프 눈금 수사대 - 같은 자료를 다른 축으로 그리면 판단이 어떻게 달라지는지 수사하는 초등 5~6학년 수학 활동 | learner-text-candidate | long-or-dense |
| index.html:12:12 | text | 그래프 눈금 수사대 | learner-text-candidate | repeated-text |
| src/App.tsx:6:51 | text | 본문으로 건너뛰기 | learner-text-candidate | — |
| src/data/feedbackRules.ts:37:17 | text | 수치와 표현을 함께 확인했어요. 훌륭한 수사예요. | learner-text-candidate | — |
| src/data/feedbackRules.ts:45:17 | text | 그래프의 모양뿐 아니라 실제 값도 찾아보세요. 어떤 단서를 더 확인하면 좋을까요? | learner-text-candidate | multiple-actions |
| src/data/feedbackRules.ts:53:17 | text | 좋아요. 시작점을 찾았어요. 눈금 간격과 단위도 확인해 볼까요? | learner-text-candidate | — |
| src/data/feedbackRules.ts:61:17 | text | 단위가 바뀌면 숫자는 달라져도 실제 양은 같을 수 있어요. 비교 관계도 함께 살펴요. | learner-text-candidate | multiple-actions |
| src/data/feedbackRules.ts:69:17 | text | 값은 확인했어요. 이제 축의 시작점과 눈금 간격도 살펴볼까요? | learner-text-candidate | multiple-actions |
| src/data/feedbackRules.ts:76:15 | text | 어떤 단서를 더 확인하면 좋을까요? 제목·축·단위·눈금·값 표를 차례로 봐요. | learner-text-candidate | — |
| src/data/feedbackRules.ts:81:5 | text | 0이 아니면 무조건 틀림 | instruction | repeated-text |
| src/data/feedbackRules.ts:86:13 | text | 선그래프는 변화를 살펴보는 목적에 따라 확대 그래프가 도움이 될 수 있어요. 단, 전체 범위 그래프도 함께 보면 좋아요. | hint | long-or-dense |
| src/data/feedbackRules.ts:89:13 | text | 막대그래프는 양을 비교할 때 0에서 시작하면 공정하게 보여요. | learner-text-candidate | multiple-conditions |
| src/data/feedbackRules.ts:98:28 | text | 확인한 단서: 없음 | learner-text-candidate | — |
| src/data/feedbackRules.ts:99:31 | text | 확인한 단서: ${count}/${total} (모든 단서 확인) | learner-text-candidate | multiple-actions |
| src/data/feedbackRules.ts:100:11 | text | 확인한 단서: ${count}/${total} | learner-text-candidate | — |
| src/data/graphCases.ts:16:13 | text | 훈련소: 눈금 수사 첫걸음 | learner-text-candidate | — |
| src/data/graphCases.ts:17:13 | text | 같은 자료를 두 가지로 그린 그래프를 나란히 봅니다. 어느 쪽이 차이를 더 크게 보이게 할까요? | learner-text-candidate | — |
| src/data/graphCases.ts:19:19 | text | 김 | learner-text-candidate | — |
| src/data/graphCases.ts:19:24 | text | 이 | learner-text-candidate | — |
| src/data/graphCases.ts:19:29 | text | 박 | learner-text-candidate | — |
| src/data/graphCases.ts:19:34 | text | 최 | learner-text-candidate | — |
| src/data/graphCases.ts:21:12 | text | 점 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:22:22 | text | 받은 점수(점) | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:28:23 | text | 그래프 A | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:30:54 | text | 점 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:30:66 | text | 받은 점수(점) | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:34:23 | text | 그래프 B | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:36:55 | text | 점 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:36:67 | text | 받은 점수(점) | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:39:56 | text | 점 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:39:68 | text | 받은 점수(점) | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:41:46 | text | 점 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:41:58 | text | 받은 점수(점) | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:42:46 | text | 점 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:42:58 | text | 받은 점수(점) | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:45:14 | text | title | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:45:30 | text | 제목 읽기 | learner-text-candidate | — |
| src/data/graphCases.ts:45:52 | text | 그래프가 무엇을 보여주는지 제목으로 확인했어요. | learner-text-candidate | — |
| src/data/graphCases.ts:46:14 | text | axes | learner-text-candidate | — |
| src/data/graphCases.ts:46:29 | text | 가로축·세로축 확인 | learner-text-candidate | — |
| src/data/graphCases.ts:46:56 | text | 두 축이 각각 무엇을 나타내는지 찾았어요. | learner-text-candidate | — |
| src/data/graphCases.ts:47:14 | text | unit | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:47:29 | text | 단위 확인 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:47:51 | text | 세로축의 단위(점)를 찾았어요. | learner-text-candidate | — |
| src/data/graphCases.ts:48:14 | text | tickstep | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:48:33 | text | 눈금 한 칸 계산 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:48:59 | text | 눈금 한 칸이 몇 점인지 계산했어요. | learner-text-candidate | — |
| src/data/graphCases.ts:49:14 | text | valuetable | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:49:35 | text | 실제 값 표 확인 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:49:61 | text | 그래프만 보지 않고 실제 숫자를 확인했어요. | learner-text-candidate | — |
| src/data/graphCases.ts:51:19 | text | 그래프를 읽을 때는 제목·축·단위·눈금 한 칸·실제 값을 차례로 확인합니다. | learner-text-candidate | multiple-conditions |
| src/data/graphCases.ts:53:8 | text | 실제 값의 차이는 ___인데, 그래프에서는 ___처럼 보입니다. | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:54:8 | text | 이 그래프의 한 칸은 ___ ___이므로, ___의 값은 ___입니다. | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:64:13 | text | 사건 1. 잘린 축 사건 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:65:13 | text | 네 반이 모은 재활용 병 수를 비교하려고 합니다. 두 그래프는 같은 자료인데 인상이 다릅니다. | learner-text-candidate | abstract-or-formal |
| src/data/graphCases.ts:67:19 | text | 1반 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:67:25 | text | 2반 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:67:31 | text | 3반 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:67:37 | text | 4반 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:69:12 | text | 개 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:70:22 | text | 재활용 병 수(개) | learner-text-candidate | abstract-or-formal, repeated-text |
| src/data/graphCases.ts:75:23 | text | 그래프 A | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:77:55 | text | 개 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:77:67 | text | 재활용 병 수(개) | learner-text-candidate | abstract-or-formal, repeated-text |
| src/data/graphCases.ts:81:23 | text | 그래프 B | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:83:55 | text | 개 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:83:67 | text | 재활용 병 수(개) | learner-text-candidate | abstract-or-formal, repeated-text |
| src/data/graphCases.ts:86:57 | text | 개 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:86:69 | text | 재활용 병 수(개) | learner-text-candidate | abstract-or-formal, repeated-text |
| src/data/graphCases.ts:88:47 | text | 개 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:88:59 | text | 재활용 병 수(개) | learner-text-candidate | abstract-or-formal, repeated-text |
| src/data/graphCases.ts:89:46 | text | 개 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:89:58 | text | 재활용 병 수(개) | learner-text-candidate | abstract-or-formal, repeated-text |
| src/data/graphCases.ts:92:14 | text | start | learner-text-candidate | — |
| src/data/graphCases.ts:92:30 | text | 축이 0에서 시작하는지 확인 | learner-text-candidate | — |
| src/data/graphCases.ts:92:62 | text | 축의 시작값이 0인지 아닌지 찾았어요. | learner-text-candidate | — |
| src/data/graphCases.ts:93:14 | text | range | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:93:30 | text | 실제 최대·최소 차이 확인 | learner-text-candidate | — |
| src/data/graphCases.ts:93:61 | text | 54-48=6개로 실제 차이는 작다는 것을 확인했어요. | learner-text-candidate | — |
| src/data/graphCases.ts:94:14 | text | unit | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:94:29 | text | 단위 확인 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:94:51 | text | 세로축 단위가 개라는 것을 찾았어요. | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:95:14 | text | valuetable | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:95:35 | text | 실제 값 표 확인 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:95:61 | text | 값 표를 먼저 확인했어요. | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:97:19 | text | 축이 0에서 시작하지 않으면 작은 차이가 크게 보일 수 있습니다. 시작점과 실제 차이를 분리해 봅니다. | learner-text-candidate | — |
| src/data/graphCases.ts:99:8 | text | 실제 값의 차이는 ___인데, 그래프에서는 ___처럼 보입니다. | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:100:8 | text | 나는 ___을(를) 고쳤습니다. 자료를 ___하게 비교하기 위해서입니다. | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:110:13 | text | 사건 2. 눈금 한 칸 실종 사건 | learner-text-candidate | — |
| src/data/graphCases.ts:111:13 | text | 일주일 동안 모은 우유팩 수를 정리했습니다. 그래프 B는 숫자가 찍힌 칸 사이에 숫자 없는 칸이 숨어 있어요. | learner-text-candidate | long-or-dense |
| src/data/graphCases.ts:113:19 | text | 월 | learner-text-candidate | — |
| src/data/graphCases.ts:113:24 | text | 화 | learner-text-candidate | — |
| src/data/graphCases.ts:113:29 | text | 수 | learner-text-candidate | — |
| src/data/graphCases.ts:113:34 | text | 목 | learner-text-candidate | — |
| src/data/graphCases.ts:115:12 | text | 개 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:116:22 | text | 우유팩 수(개) | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:121:23 | text | 그래프 A | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:123:55 | text | 개 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:123:67 | text | 우유팩 수(개) | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:127:23 | text | 그래프 B | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:130:46 | text | 숫자 없는 칸 | learner-text-candidate | — |
| src/data/graphCases.ts:135:18 | text | 개 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:136:19 | text | 우유팩 수(개) | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:141:57 | text | 개 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:141:69 | text | 우유팩 수(개) | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:143:47 | text | 개 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:143:59 | text | 우유팩 수(개) | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:144:46 | text | 개 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:144:58 | text | 우유팩 수(개) | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:147:14 | text | tickstep | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:147:33 | text | 눈금 한 칸 계산 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:147:59 | text | 숫자가 적힌 눈금 사이의 간격을 계산했어요. | learner-text-candidate | — |
| src/data/graphCases.ts:148:14 | text | midtick | learner-text-candidate | missing-term-explanation, technical-or-internal |
| src/data/graphCases.ts:148:32 | text | 숫자 없는 칸 확인 | learner-text-candidate | — |
| src/data/graphCases.ts:148:59 | text | 숫자가 없는 칸에도 값이 있다는 것을 찾았어요. | learner-text-candidate | — |
| src/data/graphCases.ts:149:14 | text | unit | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:149:29 | text | 단위 확인 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:149:51 | text | 세로축 단위가 개라는 것을 찾았어요. | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:150:14 | text | valuetable | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:150:35 | text | 실제 값 표 확인 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:150:61 | text | 값 표와 그래프를 대조했어요. | learner-text-candidate | — |
| src/data/graphCases.ts:152:19 | text | 눈금 사이에 숫자 없는 칸이 있으면 한 칸의 값을 다시 계산해야 합니다. 단위와 눈금 간격을 함께 봅니다. | learner-text-candidate | multiple-conditions |
| src/data/graphCases.ts:154:8 | text | 이 그래프의 한 칸은 ___ ___이므로, ___의 값은 ___입니다. | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:155:8 | text | 나는 ___을(를) 고쳤습니다. 자료를 ___하게 비교하기 위해서입니다. | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:166:13 | text | 사건 3. 단위 바꾸기 사건 | learner-text-candidate | — |
| src/data/graphCases.ts:167:13 | text | 세 학교 운동장 길이를 비교합니다. 그래프 B는 숫자가 훨씬 커 보이는데, 축 제목이 가려져 있어요. | learner-text-candidate | — |
| src/data/graphCases.ts:169:19 | text | 서초 | learner-text-candidate | — |
| src/data/graphCases.ts:169:25 | text | 역삼 | learner-text-candidate | — |
| src/data/graphCases.ts:169:31 | text | 개포 | learner-text-candidate | — |
| src/data/graphCases.ts:172:22 | text | 운동장 길이(m) | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:177:23 | text | 그래프 A | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:179:56 | text | m | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:179:68 | text | 운동장 길이(m) | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:183:23 | text | 그래프 B | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:186:60 | text | cm | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:189:58 | text | m | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:189:70 | text | 운동장 길이(m) | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:191:48 | text | m | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:191:60 | text | 운동장 길이(m) | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:192:52 | text | cm | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:192:65 | text | 운동장 길이(cm) | learner-text-candidate | — |
| src/data/graphCases.ts:195:14 | text | unit | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:195:29 | text | 축 단위 확인 | learner-text-candidate | — |
| src/data/graphCases.ts:195:53 | text | 그래프 B의 단위가 cm라는 것을 찾았어요. | learner-text-candidate | — |
| src/data/graphCases.ts:196:14 | text | label | learner-text-candidate | — |
| src/data/graphCases.ts:196:30 | text | 축 제목 복원 | learner-text-candidate | — |
| src/data/graphCases.ts:196:54 | text | 가려진 축 제목이 길이라는 것을 확인했어요. | learner-text-candidate | — |
| src/data/graphCases.ts:197:14 | text | relation | learner-text-candidate | — |
| src/data/graphCases.ts:197:33 | text | 단위와 비교 관계 | learner-text-candidate | — |
| src/data/graphCases.ts:197:59 | text | 단위가 달라도 실제 비교 관계는 같다는 것을 알았어요. | learner-text-candidate | — |
| src/data/graphCases.ts:198:14 | text | valuetable | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:198:35 | text | 실제 값 표 확인 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:198:61 | text | 값 표를 확인했어요. | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:200:19 | text | 단위가 바뀌면 숫자는 달라져도 실제 양은 같을 수 있습니다. 축의 단위와 제목을 반드시 함께 봅니다. | learner-text-candidate | — |
| src/data/graphCases.ts:202:8 | text | 단위가 ___에서 ___(으)로 바뀌면 숫자는 ___배 커지지만, 실제 양은 ___합니다. | learner-text-candidate | — |
| src/data/graphCases.ts:203:8 | text | 나는 ___을(를) 고쳤습니다. 자료를 ___하게 비교하기 위해서입니다. | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:213:13 | text | 사건 4. 선의 기울기 착시 사건 | learner-text-candidate | — |
| src/data/graphCases.ts:214:13 | text | 월별 도서 대출 권수입니다. 그래프 B는 기울기가 가파르게 보이지만, 전체 범위를 보면 다를 수 있어요. | learner-text-candidate | — |
| src/data/graphCases.ts:216:19 | text | 3월 | learner-text-candidate | — |
| src/data/graphCases.ts:216:25 | text | 4월 | learner-text-candidate | — |
| src/data/graphCases.ts:216:31 | text | 5월 | learner-text-candidate | — |
| src/data/graphCases.ts:216:37 | text | 6월 | learner-text-candidate | — |
| src/data/graphCases.ts:218:12 | text | 권 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:219:22 | text | 대출 권수(권) | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:224:23 | text | 그래프 A | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:226:55 | text | 권 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:226:67 | text | 대출 권수(권) | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:230:23 | text | 그래프 B | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:233:21 | text | 무조건 거짓 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:234:55 | text | 권 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:234:67 | text | 대출 권수(권) | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:237:57 | text | 권 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:237:69 | text | 대출 권수(권) | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:239:47 | text | 권 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:239:59 | text | 대출 권수(권) | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:242:14 | text | slope | learner-text-candidate | — |
| src/data/graphCases.ts:242:30 | text | 기울기 관찰 | learner-text-candidate | — |
| src/data/graphCases.ts:242:53 | text | 두 그래프의 선 기울기가 다르게 보이는 것을 확인했어요. | learner-text-candidate | — |
| src/data/graphCases.ts:243:14 | text | actualdelta | learner-text-candidate | — |
| src/data/graphCases.ts:243:36 | text | 실제 증가량 확인 | learner-text-candidate | — |
| src/data/graphCases.ts:243:62 | text | 한 달에 2권씩 늘었다는 것을 확인했어요. | learner-text-candidate | — |
| src/data/graphCases.ts:244:14 | text | range | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:244:30 | text | 축 범위 확인 | learner-text-candidate | — |
| src/data/graphCases.ts:244:54 | text | 그래프 B가 좁은 범위만 보여준다는 것을 찾았어요. | learner-text-candidate | — |
| src/data/graphCases.ts:245:14 | text | valuetable | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:245:35 | text | 실제 값 표 확인 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:245:61 | text | 값 표를 먼저 확인했어요. | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:247:19 | text | 선그래프에서 축 범위를 좁히면 작은 변화가 커 보입니다. 확대 그래프와 전체 범위 그래프를 함께 봅니다. | learner-text-candidate | — |
| src/data/graphCases.ts:249:8 | text | 실제 값의 차이는 ___인데, 그래프에서는 ___처럼 보입니다. | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:250:8 | text | 이 그래프는 ___을 비교하는 목적에 더 알맞습니다. 근거는 ___입니다. | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:260:13 | text | 사건 5. 목적에 맞는 그래프 사건 | learner-text-candidate | — |
| src/data/graphCases.ts:261:13 | text | 네 가지 급식 메뉴의 선호도 자료입니다. 무엇을 보여주고 싶은지에 따라 알맞은 그래프가 다를 수 있어요. | learner-text-candidate | — |
| src/data/graphCases.ts:263:19 | text | 비빔밥 | learner-text-candidate | — |
| src/data/graphCases.ts:263:26 | text | 김치찌개 | learner-text-candidate | — |
| src/data/graphCases.ts:263:34 | text | 돈까스 | learner-text-candidate | — |
| src/data/graphCases.ts:263:41 | text | 제육볶음 | learner-text-candidate | — |
| src/data/graphCases.ts:265:12 | text | 명 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:266:22 | text | 좋아하는 학생 수(명) | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:271:17 | text | 범주별 양 비교 | learner-text-candidate | — |
| src/data/graphCases.ts:272:23 | text | 메뉴별로 좋아하는 학생 수를 나란히 비교해요. | learner-text-candidate | — |
| src/data/graphCases.ts:277:17 | text | 시간에 따른 변화 | learner-text-candidate | — |
| src/data/graphCases.ts:278:23 | text | 시간 순서에 따른 변화를 볼 때 알맞은 목적이에요. | learner-text-candidate | — |
| src/data/graphCases.ts:283:17 | text | 전체 비율 살펴보기 | learner-text-candidate | — |
| src/data/graphCases.ts:284:23 | text | 전체에서 각 메뉴가 차지하는 비율을 살펴보는 목적이에요. | learner-text-candidate | — |
| src/data/graphCases.ts:291:23 | text | 그래프 A | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:293:54 | text | 명 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:293:66 | text | 좋아하는 학생 수(명) | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:297:23 | text | 그래프 B | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:299:55 | text | 명 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:299:67 | text | 좋아하는 학생 수(명) | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:302:56 | text | 명 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:302:68 | text | 좋아하는 학생 수(명) | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:304:46 | text | 명 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:304:58 | text | 좋아하는 학생 수(명) | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:305:46 | text | 명 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:305:58 | text | 좋아하는 학생 수(명) | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:308:14 | text | purpose | learner-text-candidate | — |
| src/data/graphCases.ts:308:32 | text | 보여줄 목적 정하기 | learner-text-candidate | — |
| src/data/graphCases.ts:308:59 | text | 범주별 양을 비교할 것인지, 변화를 볼 것인지 정했어요. | learner-text-candidate | — |
| src/data/graphCases.ts:309:14 | text | charttype | learner-text-candidate | — |
| src/data/graphCases.ts:309:34 | text | 그래프 종류 선택 | learner-text-candidate | — |
| src/data/graphCases.ts:309:60 | text | 목적에 맞는 그래프 종류를 골랐어요. | learner-text-candidate | — |
| src/data/graphCases.ts:310:14 | text | axis | learner-text-candidate | — |
| src/data/graphCases.ts:310:29 | text | 축과 단위 확인 | learner-text-candidate | — |
| src/data/graphCases.ts:310:54 | text | 제목·축·단위가 자료 내용과 맞는지 확인했어요. | learner-text-candidate | — |
| src/data/graphCases.ts:311:14 | text | valuetable | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:311:35 | text | 실제 값 표 확인 | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:311:61 | text | 값 표를 확인했어요. | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:313:19 | text | 공정한 그래프는 모양 하나가 아니라 목적과 읽기 쉬움을 고려한 표현입니다. 목적에 맞는 축과 종류를 고릅니다. | learner-text-candidate | long-or-dense |
| src/data/graphCases.ts:315:8 | text | 이 그래프는 ___을 비교하는 목적에 더 알맞습니다. 근거는 ___입니다. | learner-text-candidate | repeated-text |
| src/data/graphCases.ts:316:8 | text | 나는 ___을(를) 고쳤습니다. 자료를 ___하게 비교하기 위해서입니다. | learner-text-candidate | repeated-text |
| src/features/graph-investigator/AxisRepairPanel.tsx:2:24 | text | 축 수리 화면 | learner-text-candidate | — |
| src/features/graph-investigator/AxisRepairPanel.tsx:8:59 | text | @/types | learner-text-candidate | repeated-text |
| src/features/graph-investigator/AxisRepairPanel.tsx:10:38 | text | @/lib/graphValues | learner-text-candidate | — |
| src/features/graph-investigator/AxisRepairPanel.tsx:44:28 | text | { setSubmitted(true) onRepaired(repaired) } const previewVariant: GraphVariant = { id: 'repair-preview', displayName: '내가 고친 그래프', tag: 'fair', axis: repaired, } return ( | heading, button-or-action | long-or-dense, technical-or-internal |
| src/features/graph-investigator/AxisRepairPanel.tsx:51:19 | text | 내가 고친 그래프 | learner-text-candidate | — |
| src/features/graph-investigator/AxisRepairPanel.tsx:57:59 | text | repair-heading | heading | — |
| src/features/graph-investigator/AxisRepairPanel.tsx:58:60 | text | 공정한 그래프로 고치기 | heading | repeated-text |
| src/features/graph-investigator/AxisRepairPanel.tsx:61:38 | text | 시작점·끝값·눈금 한 칸·단위를 바꿔 보세요. 막대그래프는 0에서 시작하면 양 비교에 좋아요. (선그래프는 목적에 따라 다를 수 있어요.) | learner-text-candidate | long-or-dense |
| src/features/graph-investigator/AxisRepairPanel.tsx:68:42 | text | 축 설정 입력 | input | abstract-or-formal |
| src/features/graph-investigator/AxisRepairPanel.tsx:70:46 | text | 시작값 | learner-text-candidate | — |
| src/features/graph-investigator/AxisRepairPanel.tsx:85:46 | text | 끝값 | learner-text-candidate | — |
| src/features/graph-investigator/AxisRepairPanel.tsx:100:46 | text | 눈금 한 칸 | learner-text-candidate | — |
| src/features/graph-investigator/AxisRepairPanel.tsx:116:46 | text | 단위 | learner-text-candidate | — |
| src/features/graph-investigator/AxisRepairPanel.tsx:126:69 | text | {/* 미션3 단위 변환 옵션 */} {caseData.id === 'm3' && | learner-text-candidate | technical-or-internal |
| src/features/graph-investigator/AxisRepairPanel.tsx:128:55 | value | cm | value | repeated-text |
| src/features/graph-investigator/AxisRepairPanel.tsx:136:12 | text | 이 설정으로 고치기 | button-or-action | — |
| src/features/graph-investigator/AxisRepairPanel.tsx:156:45 | text | {assessment.accepted ? '✓ 공정한 표현이에요' : 'ℹ 다시 살펴볼까요?'} | feedback-or-error | long-or-dense |
| src/features/graph-investigator/AxisRepairPanel.tsx:157:37 | text | ✓ 공정한 표현이에요 | learner-text-candidate | — |
| src/features/graph-investigator/AxisRepairPanel.tsx:157:53 | text | ℹ 다시 살펴볼까요? | learner-text-candidate | — |
| src/features/graph-investigator/AxisRepairPanel.tsx:163:16 | text | {assessment.hint && | feedback-or-error, hint | — |
| src/features/graph-investigator/EvidencePanel.tsx:9:38 | text | @/data/feedbackRules | feedback-or-error | repeated-text |
| src/features/graph-investigator/EvidencePanel.tsx:43:48 | text | { setSelectedTemplate(idx) setBlanks([]) onNoteChange(caseData.sentenceTemplates[idx]) } const feedback = getEvidenceFeedback(state, caseData) return ( | heading, feedback-or-error | long-or-dense, technical-or-internal |
| src/features/graph-investigator/EvidencePanel.tsx:52:61 | text | evidence-heading | heading | missing-term-explanation, technical-or-internal |
| src/features/graph-investigator/EvidencePanel.tsx:53:62 | text | 근거 모으기 | heading | repeated-text |
| src/features/graph-investigator/EvidencePanel.tsx:56:38 | text | 확인한 단서에 형광펜을 치세요. 그래프만 보지 않고 실제 값·축·단위·눈금을 찾는 게 수사예요. | learner-text-candidate | — |
| src/features/graph-investigator/EvidencePanel.tsx:60:65 | aria-label | 근거 단서 선택 | aria-label | — |
| src/features/graph-investigator/EvidencePanel.tsx:72:70 | text | {checked && ( | learner-text-candidate | — |
| src/features/graph-investigator/EvidencePanel.tsx:91:45 | text | 설명 문장 완성하기 | heading | — |
| src/features/graph-investigator/EvidencePanel.tsx:95:23 | aria-label | 문장 틀 선택 | aria-label | — |
| src/features/graph-investigator/EvidencePanel.tsx:117:14 | text | 틀 {i + 1} | button-or-action | — |
| src/features/graph-investigator/EvidencePanel.tsx:137:32 | placeholder | 여기에 써요… | placeholder, input | ambiguous-reference |
| src/features/graph-investigator/EvidencePanel.tsx:138:32 | text | 빈칸 ${i + 1} | learner-text-candidate | — |
| src/features/graph-investigator/EvidencePanel.tsx:147:63 | text | ({blankCount}개 빈칸) | learner-text-candidate | — |
| src/features/graph-investigator/GraphComparePanel.tsx:15:41 | text | void /** observe 단계에서 선택 가능 여부 */ selectable?: boolean /** 강제로 0 시작 축으로 미리보기 (수사 도구 "축 0으로 보기") */ forceZeroStart?: boolean /** 선택 버튼 강조 애니메이션 (아직 선택 안 했을 때 학생 안내) */ highlightSelect?: boolean /** 목적 선택 후 선택한 그래프 형태를 미리보기로 반영 */ chartTypeOverride?: ChartType } export function GraphComparePanel({ caseData, selectedVariantId, onSelectVariant, selectable = false, forceZeroStart = false, highlightSelect = false, chartTypeOverride, }: Props) { const [showValueLabels, setShowValueLabels] = useState(true) const [showActualDiff, setShowActualDiff] = useState(false) return ( | heading, instruction | long-or-dense, multiple-actions, multiple-conditions, technical-or-internal |
| src/features/graph-investigator/GraphComparePanel.tsx:18:33 | text | 축 0으로 보기 | learner-text-candidate | repeated-text |
| src/features/graph-investigator/GraphComparePanel.tsx:39:60 | text | compare-heading | heading | — |
| src/features/graph-investigator/GraphComparePanel.tsx:41:63 | text | 두 그래프 비교 | heading | — |
| src/features/graph-investigator/GraphComparePanel.tsx:44:63 | aria-label | 수사 도구 | aria-label | repeated-text |
| src/features/graph-investigator/GraphComparePanel.tsx:50:12 | text | 값 표시 | button-or-action | — |
| src/features/graph-investigator/GraphComparePanel.tsx:58:12 | text | 실제 차이 표시 | button-or-action | — |
| src/features/graph-investigator/GraphComparePanel.tsx:65:38 | text | { // forceZeroStart 도구: min을 0으로 강제 (수사 도구 "축 0으로 보기") const variant = forceZeroStart ? { ...v, axis: { ...v.axis, min: 0 }, chartType: chartTypeOverride ?? v.chartType } : { ...v, chartType: chartTypeOverride ?? v.chartType } return ( | learner-text-candidate | long-or-dense, technical-or-internal |
| src/features/graph-investigator/GraphComparePanel.tsx:66:53 | text | 축 0으로 보기 | learner-text-candidate | repeated-text |
| src/features/graph-investigator/GraphComparePanel.tsx:87:63 | text | {selectedVariantId ? isCorrectMoreEmphasized(caseData, selectedVariantId) ? '좋아요. 축과 눈금을 비교한 결과와 잘 맞는 선택이에요.' : selectedVariantId === 'tie' ? '두 그래프가 정말 같은 정도로 보이는지 축 범위와 눈금을 다시 확인해 보세요.' : '선택한 뒤에도 실제 값과 축 범위를 다시 확인해 보세요.' : '어느 쪽이 차이를 더 크게 보이게 하나요? 또는 두 그래프가 같다고 생각하나요?'} | learner-text-candidate | long-or-dense, multiple-actions, multiple-conditions, technical-or-internal |
| src/features/graph-investigator/GraphComparePanel.tsx:90:20 | text | 좋아요. 축과 눈금을 비교한 결과와 잘 맞는 선택이에요. | learner-text-candidate | multiple-actions |
| src/features/graph-investigator/GraphComparePanel.tsx:92:22 | text | 두 그래프가 정말 같은 정도로 보이는지 축 범위와 눈금을 다시 확인해 보세요. | learner-text-candidate | — |
| src/features/graph-investigator/GraphComparePanel.tsx:93:22 | text | 선택한 뒤에도 실제 값과 축 범위를 다시 확인해 보세요. | learner-text-candidate | multiple-actions |
| src/features/graph-investigator/GraphComparePanel.tsx:94:18 | text | 어느 쪽이 차이를 더 크게 보이게 하나요? 또는 두 그래프가 같다고 생각하나요? | learner-text-candidate | — |
| src/features/graph-investigator/GraphComparePanel.tsx:101:12 | text | {selectedVariantId === 'tie' ? '✓ 두 그래프가 같은 정도로 보여요' : '두 그래프가 같은 정도로 보여요'} | button-or-action | long-or-dense, technical-or-internal |
| src/features/graph-investigator/GraphComparePanel.tsx:102:45 | text | ✓ 두 그래프가 같은 정도로 보여요 | learner-text-candidate | — |
| src/features/graph-investigator/GraphComparePanel.tsx:102:69 | text | 두 그래프가 같은 정도로 보여요 | learner-text-candidate | — |
| src/features/graph-investigator/GraphInvestigatorApp.tsx:17:83 | text | } const caseData = graphCases[view.index] if (!caseData) { // 외부 입력으로 잘못된 미션 번호가 들어와도 렌더링 중 상태를 바꾸지 않고 안전하게 시작 화면으로 복귀한다. return | input | abstract-or-formal, long-or-dense |
| src/features/graph-investigator/InvestigationChart.tsx:9:47 | text | @/types | learner-text-candidate | repeated-text |
| src/features/graph-investigator/InvestigationChart.tsx:10:68 | text | @/lib/graphScale | learner-text-candidate | — |
| src/features/graph-investigator/InvestigationChart.tsx:23:18 | text | 더 크게 보인다 | learner-text-candidate | — |
| src/features/graph-investigator/InvestigationChart.tsx:75:30 | text | margin.left + barSlot * i + (barSlot - barWidth) / 2 // 실제 차이 (수사 도구) const actualMax = Math.max(...values) const actualMin = Math.min(...values) const actualDiff = actualMax - actualMin const learnerLabel = `그래프 ${variant.id}` const title = `${learnerLabel}: ${caseData.title}. 세로축 ${axis.min}부터 ${axis.max}까지, 한 칸 ${axis.tickStep}${axis.unit}.` // 정직/주의 패턴 - 색 외에 텍스처로 구분 (사양서 12절 색 의존 금지) const patternId = `pattern-${chartId}-${variant.tag}` const titleId = `${chartId}-title` const descId = `${chartId}-desc` return ( | heading | long-or-dense, technical-or-internal |
| src/features/graph-investigator/InvestigationChart.tsx:82:25 | text | 그래프 ${variant.id} | learner-text-candidate | missing-term-explanation, technical-or-internal |
| src/features/graph-investigator/InvestigationChart.tsx:83:18 | text | ${learnerLabel}: ${caseData.title}. 세로축 ${axis.min}부터 ${axis.max}까지, 한 칸 ${axis.tickStep}${axis.unit}. | heading | long-or-dense |
| src/features/graph-investigator/InvestigationChart.tsx:98:16 | text | {onSelect && ( | button-or-action | — |
| src/features/graph-investigator/InvestigationChart.tsx:105:26 | text | ${learnerLabel}를 차이가 더 크게 보이는 그래프로 선택 | learner-text-candidate | — |
| src/features/graph-investigator/InvestigationChart.tsx:106:12 | text | {selected ? `✓ ${learnerLabel} 선택됨` : `${learnerLabel}가 더 커 보여요`} | button-or-action | long-or-dense |
| src/features/graph-investigator/InvestigationChart.tsx:107:26 | text | ✓ ${learnerLabel} 선택됨 | learner-text-candidate | — |
| src/features/graph-investigator/InvestigationChart.tsx:107:52 | text | ${learnerLabel}가 더 커 보여요 | learner-text-candidate | — |
| src/features/graph-investigator/InvestigationChart.tsx:117:27 | text | ${titleId} ${descId} | learner-text-candidate | missing-term-explanation, technical-or-internal |
| src/features/graph-investigator/InvestigationChart.tsx:123:27 | text | `${c} ${values[i]}${axis.unit}`) .join(', ')} . 실제 값 차이 {actualDiff} {axis.unit}. | learner-text-candidate | long-or-dense |
| src/features/graph-investigator/InvestigationChart.tsx:129:15 | text | {/* 정직: 사선 패턴 / 주의: 점 패턴. 색 외 텍스처로 구분 (사양서 12절) */} | learner-text-candidate | — |
| src/features/graph-investigator/InvestigationChart.tsx:166:44 | text | Math.abs(label - t) | learner-text-candidate | — |
| src/features/graph-investigator/InvestigationChart.tsx:177:17 | text | ) })} {/* 세로축 선 */} | learner-text-candidate | — |
| src/features/graph-investigator/InvestigationChart.tsx:189:11 | text | {/* 가로축 선 */} | learner-text-candidate | — |
| src/features/graph-investigator/InvestigationChart.tsx:198:11 | text | {/* 세로축 라벨 (단위 포함) */} | learner-text-candidate | — |
| src/features/graph-investigator/InvestigationChart.tsx:208:16 | text | {/* 한 칸 값 안내 */} | instruction | — |
| src/features/graph-investigator/InvestigationChart.tsx:215:10 | text | 한 칸 = {axis.tickStep}{axis.unit} | learner-text-candidate | — |
| src/features/graph-investigator/InvestigationChart.tsx:232:53 | text | #2563eb | learner-text-candidate | repeated-text |
| src/features/graph-investigator/InvestigationChart.tsx:232:65 | text | #d97706 | learner-text-candidate | repeated-text |
| src/features/graph-investigator/InvestigationChart.tsx:234:19 | text | {showValueLabels && ( | learner-text-candidate | repeated-text |
| src/features/graph-investigator/InvestigationChart.tsx:260:13 | text | {/* 영역 채우기 */} | learner-text-candidate | — |
| src/features/graph-investigator/InvestigationChart.tsx:273:47 | text | rgba(37, 99, 235, 0.12) | learner-text-candidate | — |
| src/features/graph-investigator/InvestigationChart.tsx:273:75 | text | rgba(217, 119, 6, 0.12) | learner-text-candidate | — |
| src/features/graph-investigator/InvestigationChart.tsx:274:15 | text | {/* 선 */} | learner-text-candidate | — |
| src/features/graph-investigator/InvestigationChart.tsx:285:49 | text | #2563eb | learner-text-candidate | repeated-text |
| src/features/graph-investigator/InvestigationChart.tsx:285:61 | text | #d97706 | learner-text-candidate | repeated-text |
| src/features/graph-investigator/InvestigationChart.tsx:300:53 | text | #2563eb | learner-text-candidate | repeated-text |
| src/features/graph-investigator/InvestigationChart.tsx:300:65 | text | #d97706 | learner-text-candidate | repeated-text |
| src/features/graph-investigator/InvestigationChart.tsx:303:21 | text | {showValueLabels && ( | learner-text-candidate | repeated-text |
| src/features/graph-investigator/InvestigationChart.tsx:327:14 | text | )} {/* 실제 차이 표시 (수사 도구) */} {showActualDiff && ( | learner-text-candidate | — |
| src/features/graph-investigator/InvestigationChart.tsx:340:14 | text | 실제 차이: {actualDiff}{axis.unit} | learner-text-candidate | — |
| src/features/graph-investigator/MissionScreen.tsx:24:16 | text | void } const PHASE_LABELS: Record | learner-text-candidate | technical-or-internal |
| src/features/graph-investigator/MissionScreen.tsx:27:43 | text | = { observe: '1. 그래프 관찰', 'check-values': '2. 실제 값 확인', explain: '3. 근거·설명', repair: '4. 축 고치기', reflect: '5. 수사 기록', } export function MissionScreen({ caseData, missionIndex, totalMissions, onPrev, onNext, onExit, }: Props) { const { state, markValueTableOpened, selectGraph, selectPurpose, selectChartType, toggleEvidence, setRepairedAxis, setNote, nextPhase, complete, } = useInvestigationState(caseData) const [valueTableOpen, setValueTableOpen] = useState(false) const [zeroStartTool, setZeroStartTool] = useState(false) const [gateMsg, setGateMsg] = useState | learner-text-candidate | long-or-dense, multiple-actions, technical-or-internal |
| src/features/graph-investigator/MissionScreen.tsx:28:13 | text | 1. 그래프 관찰 | learner-text-candidate | repeated-text |
| src/features/graph-investigator/MissionScreen.tsx:29:20 | text | 2. 실제 값 확인 | learner-text-candidate | — |
| src/features/graph-investigator/MissionScreen.tsx:30:13 | text | 3. 근거·설명 | learner-text-candidate | — |
| src/features/graph-investigator/MissionScreen.tsx:31:12 | text | 4. 축 고치기 | learner-text-candidate | — |
| src/features/graph-investigator/MissionScreen.tsx:32:13 | text | 5. 수사 기록 | learner-text-candidate | — |
| src/features/graph-investigator/MissionScreen.tsx:62:18 | text | { const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches const activeStep = phaseRef.current?.querySelector | learner-text-candidate | long-or-dense |
| src/features/graph-investigator/MissionScreen.tsx:64:70 | text | [aria-current="step"] | learner-text-candidate | repeated-text, technical-or-internal |
| src/features/graph-investigator/MissionScreen.tsx:84:33 | text | { const next = !valueTableOpen setValueTableOpen(next) if (next) { markValueTableOpened() setGateMsg(null) } } const isLastPhase = state.phase === 'reflect' // 필수 액션이 남았는지 (강조 애니메이션 대상). 학생에게 "지금 이걸 하세요" 안내. const needsPurposeChoice = state.phase === 'observe' && Boolean(caseData.purposeOptions?.length) && (!state.selectedPurpose \|\| !state.selectedChartType) const needsSelectGraph = state.phase === 'observe' && !state.selectedGraphId const needsOpenValueTable = state.phase === 'check-values' && !state.valueTableOpened const needsEvidence = state.phase === 'explain' && state.selectedEvidence.length === 0 const needsNote = state.phase === 'explain' && (!state.note.trim() \|\| state.note.includes('___')) const needsRepair = state.phase === 'repair' && !state.repairedAxis // "다음 단계로" 강조: 현재 단계의 필수 액션이 남았을 때 const needsNext = needsPurposeChoice \|\| needsSelectGraph \|\| needsOpenValueTable \|\| needsEvidence \|\| needsNote \|\| needsRepair const phaseNumber = Object.keys(PHASE_LABELS).indexOf(state.phase) + 1 return ( | instruction | long-or-dense, technical-or-internal |
| src/features/graph-investigator/MissionScreen.tsx:95:39 | text | 지금 이걸 하세요 | instruction | — |
| src/features/graph-investigator/MissionScreen.tsx:105:7 | text | 다음 단계로 | learner-text-candidate | — |
| src/features/graph-investigator/MissionScreen.tsx:113:72 | text | ← 미션 목록 | button-or-action | — |
| src/features/graph-investigator/MissionScreen.tsx:116:72 | aria-label | 미션 진행 상태 | aria-label | — |
| src/features/graph-investigator/MissionScreen.tsx:116:82 | text | 미션 {missionIndex + 1} / {totalMissions} | learner-text-candidate | — |
| src/features/graph-investigator/MissionScreen.tsx:126:58 | text | 현재 단계 {phaseNumber}/5 · {PHASE_LABELS[state.phase]} | learner-text-candidate | long-or-dense, missing-term-explanation, technical-or-internal |
| src/features/graph-investigator/MissionScreen.tsx:128:11 | text | {/* 단계 표시기 */} | learner-text-candidate | — |
| src/features/graph-investigator/MissionScreen.tsx:131:69 | aria-label | 수사 단계 | aria-label | repeated-text |
| src/features/graph-investigator/MissionScreen.tsx:141:12 | text | {/* 값 표 - 모든 단계에서 접근 가능 (사양서 7.2절 "값 보기") */} | learner-text-candidate | — |
| src/features/graph-investigator/MissionScreen.tsx:143:42 | text | 값 보기 | learner-text-candidate | repeated-text |
| src/features/graph-investigator/MissionScreen.tsx:149:9 | text | {/* 단계별 본문 */} | learner-text-candidate | — |
| src/features/graph-investigator/MissionScreen.tsx:165:67 | aria-label | 수사 도구 | aria-label | repeated-text |
| src/features/graph-investigator/MissionScreen.tsx:171:16 | text | 축 0으로 보기 | button-or-action | repeated-text |
| src/features/graph-investigator/MissionScreen.tsx:191:23 | text | ✓ 두 그래프가 같은 정도로 보인다고 골랐어요. 이제 실제 값을 확인하러 가요. | learner-text-candidate | — |
| src/features/graph-investigator/MissionScreen.tsx:193:23 | text | ✓ 그래프 {state.selectedGraphId}를 골랐어요. 이제 실제 값을 확인하러 가요. | learner-text-candidate | long-or-dense, missing-term-explanation, technical-or-internal |
| src/features/graph-investigator/MissionScreen.tsx:196:21 | text | 두 그래프를 살펴보고, 차이가 더 크게 보이는 쪽을 골라보세요. | learner-text-candidate | — |
| src/features/graph-investigator/MissionScreen.tsx:201:53 | text | 그래프만 보지 말고, 위 | learner-text-candidate | — |
| src/features/graph-investigator/MissionScreen.tsx:202:39 | text | 값 표 | learner-text-candidate | — |
| src/features/graph-investigator/MissionScreen.tsx:202:51 | text | 를 열어 실제 숫자를 확인하세요. 최댓값과 최솟값의 차이가 몇인지 직접 계산해 보세요. | learner-text-candidate | multiple-actions |
| src/features/graph-investigator/MissionScreen.tsx:240:13 | text | {/* 단계 이동 */} {!isLastPhase && ( | learner-text-candidate | — |
| src/features/graph-investigator/MissionScreen.tsx:250:104 | text | 이전 미션 | button-or-action | — |
| src/features/graph-investigator/MissionScreen.tsx:257:12 | text | 다음 단계로 → | button-or-action | — |
| src/features/graph-investigator/PurposeChoicePanel.tsx:12:47 | text | void highlight?: boolean } const CHART_TYPE_OPTIONS: Array | learner-text-candidate | long-or-dense, technical-or-internal |
| src/features/graph-investigator/PurposeChoicePanel.tsx:16:87 | text | = [ { id: 'bar', label: '막대그래프', description: '항목의 양을 나란히 비교할 때' }, { id: 'line', label: '선그래프', description: '시간 순서에 따른 변화를 볼 때' }, ] export function PurposeChoicePanel({ caseData, selectedPurpose, selectedChartType, onSelectPurpose, onSelectChartType, highlight = false, }: Props) { const options = caseData.purposeOptions ?? [] if (options.length === 0) return null const selectionComplete = selectedPurpose !== undefined && selectedChartType !== undefined const selectionMatches = selectedPurpose === caseData.intendedPurpose && selectedChartType === caseData.chartType return ( | heading | long-or-dense, multiple-conditions, technical-or-internal |
| src/features/graph-investigator/PurposeChoicePanel.tsx:17:10 | text | bar | learner-text-candidate | — |
| src/features/graph-investigator/PurposeChoicePanel.tsx:17:24 | text | 막대그래프 | learner-text-candidate | repeated-text |
| src/features/graph-investigator/PurposeChoicePanel.tsx:17:46 | text | 항목의 양을 나란히 비교할 때 | learner-text-candidate | multiple-conditions |
| src/features/graph-investigator/PurposeChoicePanel.tsx:18:10 | text | line | learner-text-candidate | repeated-text |
| src/features/graph-investigator/PurposeChoicePanel.tsx:18:25 | text | 선그래프 | learner-text-candidate | repeated-text |
| src/features/graph-investigator/PurposeChoicePanel.tsx:18:46 | text | 시간 순서에 따른 변화를 볼 때 | learner-text-candidate | — |
| src/features/graph-investigator/PurposeChoicePanel.tsx:37:60 | text | purpose-heading | heading | — |
| src/features/graph-investigator/PurposeChoicePanel.tsx:38:61 | text | 먼저, 무엇을 보여줄지 정해요 | heading | — |
| src/features/graph-investigator/PurposeChoicePanel.tsx:41:38 | text | 같은 자료도 목적에 따라 알맞은 그래프가 달라질 수 있어요. 목적과 그래프 형태를 골라 보세요. | learner-text-candidate | — |
| src/features/graph-investigator/PurposeChoicePanel.tsx:46:49 | text | 보여줄 목적 | learner-text-candidate | — |
| src/features/graph-investigator/PurposeChoicePanel.tsx:47:75 | aria-label | 그래프 목적 선택 | aria-label | — |
| src/features/graph-investigator/PurposeChoicePanel.tsx:48:42 | text | { const selected = selectedPurpose === option.id return ( | button-or-action | long-or-dense, technical-or-internal |
| src/features/graph-investigator/PurposeChoicePanel.tsx:68:49 | text | 그래프 형태 | learner-text-candidate | — |
| src/features/graph-investigator/PurposeChoicePanel.tsx:69:78 | aria-label | 그래프 형태 선택 | aria-label | — |
| src/features/graph-investigator/PurposeChoicePanel.tsx:70:46 | text | { const selected = selectedChartType === option.id return ( | button-or-action | long-or-dense, technical-or-internal |
| src/features/graph-investigator/PurposeChoicePanel.tsx:94:10 | text | {selectionMatches ? '좋아요. 이 자료는 메뉴별 양을 비교하므로 막대그래프가 잘 맞아요.' : '자료의 범주와 시간 순서를 살펴보며 목적과 그래프 형태를 다시 생각해 보세요.'} | learner-text-candidate | long-or-dense, multiple-actions |
| src/features/graph-investigator/PurposeChoicePanel.tsx:96:16 | text | 좋아요. 이 자료는 메뉴별 양을 비교하므로 막대그래프가 잘 맞아요. | learner-text-candidate | — |
| src/features/graph-investigator/PurposeChoicePanel.tsx:97:16 | text | 자료의 범주와 시간 순서를 살펴보며 목적과 그래프 형태를 다시 생각해 보세요. | learner-text-candidate | — |
| src/features/graph-investigator/ResultCard.tsx:9:36 | text | @/data/feedbackRules | feedback-or-error | repeated-text |
| src/features/graph-investigator/ResultCard.tsx:22:57 | text | tie | learner-text-candidate | — |
| src/features/graph-investigator/ResultCard.tsx:23:8 | text | 두 그래프가 같은 정도로 보임 | learner-text-candidate | — |
| src/features/graph-investigator/ResultCard.tsx:25:10 | text | 그래프 ${state.selectedGraphId} | learner-text-candidate | missing-term-explanation, technical-or-internal |
| src/features/graph-investigator/ResultCard.tsx:26:10 | text | 없음 | learner-text-candidate | repeated-text |
| src/features/graph-investigator/ResultCard.tsx:32:6 | text | [수사 기록] ${caseData.title} | learner-text-candidate | — |
| src/features/graph-investigator/ResultCard.tsx:33:6 | text | 핵심 개념: ${caseData.coreConcept} | learner-text-candidate | — |
| src/features/graph-investigator/ResultCard.tsx:35:6 | text | 그래프 인상 선택: ${selectedGraphLabel} | learner-text-candidate | — |
| src/features/graph-investigator/ResultCard.tsx:36:34 | text | 선택한 목적: ${selectedPurposeLabel} | learner-text-candidate | — |
| src/features/graph-investigator/ResultCard.tsx:38:10 | text | 고친 축: ${state.repairedAxis.min}~${state.repairedAxis.max}, 한 칸 ${state.repairedAxis.tickStep}${state.repairedAxis.unit} | learner-text-candidate | long-or-dense, technical-or-internal |
| src/features/graph-investigator/ResultCard.tsx:39:10 | text | 고친 축: 없음 | learner-text-candidate | — |
| src/features/graph-investigator/ResultCard.tsx:40:6 | text | 설명: ${state.note \|\| '(미작성)'} | learner-text-candidate | technical-or-internal |
| src/features/graph-investigator/ResultCard.tsx:48:23 | text | setCopied(false), 2000) } catch { // 클립보드 미지원/거부 시 — 텍스트를 선택 가능한 영역으로 노출해 수동 복사 유도 setCopied(false) setShowTextFallback(true) } } return ( | heading | long-or-dense |
| src/features/graph-investigator/ResultCard.tsx:57:58 | text | result-heading | heading | — |
| src/features/graph-investigator/ResultCard.tsx:58:60 | text | 수사 기록 카드 | heading | repeated-text |
| src/features/graph-investigator/ResultCard.tsx:61:38 | text | 수사를 마쳤어요! 그래프의 모양만 보지 않고 단서를 찾은 점이 훌륭합니다. | learner-text-candidate | — |
| src/features/graph-investigator/ResultCard.tsx:67:45 | text | 핵심 개념 | learner-text-candidate | — |
| src/features/graph-investigator/ResultCard.tsx:71:45 | text | 확인한 단서 | learner-text-candidate | — |
| src/features/graph-investigator/ResultCard.tsx:74:18 | text | 없음 | learner-text-candidate | repeated-text |
| src/features/graph-investigator/ResultCard.tsx:78:59 | text | e.id === id)?.label ?? id, ) .join(', ')} | learner-text-candidate | technical-or-internal |
| src/features/graph-investigator/ResultCard.tsx:84:45 | text | 그래프 인상 선택 | learner-text-candidate | — |
| src/features/graph-investigator/ResultCard.tsx:86:15 | text | {selectedPurposeLabel && ( | learner-text-candidate | — |
| src/features/graph-investigator/ResultCard.tsx:89:47 | text | 선택한 목적 | learner-text-candidate | — |
| src/features/graph-investigator/ResultCard.tsx:90:47 | text | {selectedPurposeLabel} · {state.selectedChartType === 'line' ? '선그래프' : '막대그래프'} | learner-text-candidate | long-or-dense, technical-or-internal |
| src/features/graph-investigator/ResultCard.tsx:91:70 | text | line | learner-text-candidate | repeated-text |
| src/features/graph-investigator/ResultCard.tsx:91:79 | text | 선그래프 | learner-text-candidate | repeated-text |
| src/features/graph-investigator/ResultCard.tsx:91:88 | text | 막대그래프 | learner-text-candidate | repeated-text |
| src/features/graph-investigator/ResultCard.tsx:96:45 | text | 고친 축 | learner-text-candidate | — |
| src/features/graph-investigator/ResultCard.tsx:97:45 | text | {state.repairedAxis ? `${state.repairedAxis.min}~${state.repairedAxis.max}, 한 칸 ${state.repairedAxis.tickStep}${state.repairedAxis.unit}` : '고치지 않음'} | learner-text-candidate | long-or-dense, technical-or-internal |
| src/features/graph-investigator/ResultCard.tsx:99:18 | text | ${state.repairedAxis.min}~${state.repairedAxis.max}, 한 칸 ${state.repairedAxis.tickStep}${state.repairedAxis.unit} | learner-text-candidate | long-or-dense, missing-term-explanation, technical-or-internal |
| src/features/graph-investigator/ResultCard.tsx:100:18 | text | 고치지 않음 | learner-text-candidate | — |
| src/features/graph-investigator/ResultCard.tsx:104:45 | text | 내 설명 | learner-text-candidate | — |
| src/features/graph-investigator/ResultCard.tsx:105:45 | text | {state.note \|\| '(설명을 작성하지 않았어요)'} | learner-text-candidate | technical-or-internal |
| src/features/graph-investigator/ResultCard.tsx:105:61 | text | (설명을 작성하지 않았어요) | learner-text-candidate | — |
| src/features/graph-investigator/ResultCard.tsx:110:81 | text | {copied ? '✓ 복사됨' : '기록 복사'} | button-or-action | — |
| src/features/graph-investigator/ResultCard.tsx:111:22 | text | ✓ 복사됨 | learner-text-candidate | — |
| src/features/graph-investigator/ResultCard.tsx:111:32 | text | 기록 복사 | learner-text-candidate | — |
| src/features/graph-investigator/ResultCard.tsx:113:71 | text | {copied ? '수사 기록이 클립보드에 복사되었습니다.' : ''} | learner-text-candidate | — |
| src/features/graph-investigator/ResultCard.tsx:114:22 | text | 수사 기록이 클립보드에 복사되었습니다. | learner-text-candidate | — |
| src/features/graph-investigator/ResultCard.tsx:115:16 | text | {showTextFallback && ( | learner-text-candidate | — |
| src/features/graph-investigator/ResultCard.tsx:117:47 | text | 복사가 안 되면 아래 글을 직접 드래그해서 복사하세요. | learner-text-candidate | — |
| src/features/graph-investigator/ResultCard.tsx:125:72 | text | ← 이전 미션 | button-or-action | — |
| src/features/graph-investigator/ResultCard.tsx:128:75 | text | {isLast ? '수사 종료 →' : '다음 미션 →'} | button-or-action | — |
| src/features/graph-investigator/ResultCard.tsx:129:22 | text | 수사 종료 → | learner-text-candidate | — |
| src/features/graph-investigator/ResultCard.tsx:129:34 | text | 다음 미션 → | learner-text-candidate | — |
| src/features/graph-investigator/StartScreen.tsx:19:41 | text | 초등 5~6학년 수학 · 미디어 문해 | learner-text-candidate | — |
| src/features/graph-investigator/StartScreen.tsx:20:40 | text | 그래프 눈금 수사대 | heading | repeated-text |
| src/features/graph-investigator/StartScreen.tsx:21:42 | text | 같은 자료를 다른 축으로 그리면 판단이 어떻게 달라지는지 수사하는 한 차시 활동 | learner-text-candidate | — |
| src/features/graph-investigator/StartScreen.tsx:26:60 | text | intro-heading | heading | — |
| src/features/graph-investigator/StartScreen.tsx:27:55 | text | 수사 안내 | heading, instruction | — |
| src/features/graph-investigator/StartScreen.tsx:30:12 | text | 그래프는 같은 자료라도 | learner-text-candidate | — |
| src/features/graph-investigator/StartScreen.tsx:31:32 | text | 축의 시작점·눈금 간격·단위 | learner-text-candidate | — |
| src/features/graph-investigator/StartScreen.tsx:31:56 | text | 가 다르면 다르게 보일 수 있어요. 이 수사대에서는 그래프의 모양만 보지 않고, 실제 숫자와 표현을 함께 확인하는 연습을 합니다. | learner-text-candidate | long-or-dense |
| src/features/graph-investigator/StartScreen.tsx:35:54 | aria-label | 같은 값도 축에 따라 다르게 보이는 예시 | aria-label | — |
| src/features/graph-investigator/StartScreen.tsx:37:21 | text | 같은 값, 다른 인상 | learner-text-candidate | — |
| src/features/graph-investigator/StartScreen.tsx:38:19 | text | 막대보다 먼저 축과 눈금을 살펴봐요. | learner-text-candidate | — |
| src/features/graph-investigator/StartScreen.tsx:40:61 | aria-label | 축이 다른 두 막대그래프 예시 | aria-label | — |
| src/features/graph-investigator/StartScreen.tsx:46:54 | text | A · 0 시작 | learner-text-candidate | — |
| src/features/graph-investigator/StartScreen.tsx:52:55 | text | B · 시작점 확인 | learner-text-candidate | — |
| src/features/graph-investigator/StartScreen.tsx:56:15 | text | 제목과 두 축, 단위, 눈금 한 칸을 찾습니다. | learner-text-candidate | — |
| src/features/graph-investigator/StartScreen.tsx:57:15 | text | 값 표를 열어 실제 숫자를 확인합니다. | learner-text-candidate | — |
| src/features/graph-investigator/StartScreen.tsx:58:15 | text | 시각적 인상과 실제 수치 차이를 비교합니다. | learner-text-candidate | — |
| src/features/graph-investigator/StartScreen.tsx:59:15 | text | 공정한 그래프로 축을 고치고 이유를 씁니다. | learner-text-candidate | — |
| src/features/graph-investigator/StartScreen.tsx:61:38 | text | 수업 시간: 약 20분 · 서버 없이 브라우저에서만 실행 · 새로고침하면 처음부터 | learner-text-candidate | — |
| src/features/graph-investigator/StartScreen.tsx:66:63 | text | missions-heading | heading | — |
| src/features/graph-investigator/StartScreen.tsx:67:59 | text | 사건 선택 | heading | — |
| src/features/graph-investigator/StartScreen.tsx:78:55 | text | {c.isTutorial ? '연습' : `${i}번`} | learner-text-candidate | — |
| src/features/graph-investigator/StartScreen.tsx:79:36 | text | 연습 | learner-text-candidate | — |
| src/features/graph-investigator/StartScreen.tsx:79:43 | text | ${i}번 | learner-text-candidate | — |
| src/features/graph-investigator/StartScreen.tsx:81:73 | text | {i === 0 && | learner-text-candidate | — |
| src/features/graph-investigator/StartScreen.tsx:82:75 | text | 추천 시작 | learner-text-candidate | — |
| src/features/graph-investigator/StartScreen.tsx:90:62 | text | updates-heading | heading | — |
| src/features/graph-investigator/StartScreen.tsx:98:36 | text | {showUpdates ? '▼' : '▶'} | learner-text-candidate | — |
| src/features/graph-investigator/StartScreen.tsx:98:68 | text | 업데이트 내역 | button-or-action | — |
| src/features/graph-investigator/StartScreen.tsx:99:18 | text | {showUpdates && ( | button-or-action | — |
| src/features/graph-investigator/StartScreen.tsx:104:44 | text | · 최초 MVP 공개. 튜토리얼 + 5개 사건(잘린 축, 눈금 한 칸, 단위 바꾸기, 선 기울기 착시, 목적에 맞는 그래프). | learner-text-candidate | long-or-dense, technical-or-internal |
| src/features/graph-investigator/StartScreen.tsx:108:44 | text | · 판정 문구 조정: "왜곡" 대신 "과장되어 보일 수 있음" 사용. "0이 아니면 무조건 틀림" 오개념 방지 문구 추가. | learner-text-candidate | long-or-dense |
| src/features/graph-investigator/StartScreen.tsx:108:58 | text | 왜곡 | learner-text-candidate | — |
| src/features/graph-investigator/StartScreen.tsx:109:20 | text | 사용. | learner-text-candidate | — |
| src/features/graph-investigator/StartScreen.tsx:112:44 | text | · 접근성: 색 외 텍스처(사선/점)로 정직/주의 구분, 키보드 조작·스크린리더 지원. | learner-text-candidate | — |
| src/features/graph-investigator/StartScreen.tsx:116:44 | text | · 실제 사용자 관점에서 미션 안내·모바일 흐름·단계 이동을 다듬었습니다. | instruction | — |
| src/features/graph-investigator/StartScreen.tsx:119:44 | text | · 단계별 필수 액션 버튼에 `gi-pulse` 아우라 강조를 추가했습니다. | learner-text-candidate | — |
| src/features/graph-investigator/StartScreen.tsx:122:44 | text | · 단위 변환·눈금선·동점 선택·목적 선택과 모바일 입력 흐름을 개선했습니다. | input | abstract-or-formal, multiple-actions |
| src/features/graph-investigator/ValueTable.tsx:2:23 | text | 값 보기 | learner-text-candidate | repeated-text |
| src/features/graph-investigator/ValueTable.tsx:20:29 | text | display.converted) return ( | heading | — |
| src/features/graph-investigator/ValueTable.tsx:23:66 | text | value-table-heading | heading | — |
| src/features/graph-investigator/ValueTable.tsx:31:59 | text | {opened ? '▼' : '▶'} | learner-text-candidate | — |
| src/features/graph-investigator/ValueTable.tsx:34:40 | text | 값 표 보기 (실제 숫자 확인) | heading | — |
| src/features/graph-investigator/ValueTable.tsx:35:56 | aria-label | 필수 | aria-label | repeated-text |
| src/features/graph-investigator/ValueTable.tsx:35:60 | text | 필수 | learner-text-candidate | repeated-text |
| src/features/graph-investigator/ValueTable.tsx:38:16 | text | {opened && ( | button-or-action | — |
| src/features/graph-investigator/ValueTable.tsx:43:45 | text | {caseData.title}의 기준 원자료와 그래프별 표시값 표. | learner-text-candidate | — |
| src/features/graph-investigator/ValueTable.tsx:48:33 | text | 항목 | learner-text-candidate | — |
| src/features/graph-investigator/ValueTable.tsx:58:33 | text | 기준 값({caseData.unit}) | learner-text-candidate | — |
| src/features/graph-investigator/ValueTable.tsx:66:27 | text | display-${variant.id} | learner-text-candidate | missing-term-explanation, technical-or-internal |
| src/features/graph-investigator/ValueTable.tsx:67:35 | text | 그래프 {variant.id} 표시값({display.unit}) | learner-text-candidate | technical-or-internal |
| src/features/graph-investigator/ValueTable.tsx:82:36 | text | 0 && '그래프마다 표시 단위가 다를 수 있으니 단위도 함께 비교해요.'} | learner-text-candidate | — |
| src/features/graph-investigator/ValueTable.tsx:82:43 | text | 그래프마다 표시 단위가 다를 수 있으니 단위도 함께 비교해요. | learner-text-candidate | — |
| src/features/graph-investigator/useInvestigationState.ts:45:36 | text | 0 && (!state.selectedPurpose \|\| !state.selectedChartType) ) { return { ok: false, reason: '먼저 목적과 그래프 형태를 골라보세요.', } } // observe → check-values: 먼저 그래프를 비교하며 하나 골라야 if (state.phase === 'observe' && !state.selectedGraphId) { return { ok: false, reason: '먼저 두 그래프를 살펴보고, 차이가 더 크게 보이는 쪽을 골라보세요.', } } if (state.phase === 'check-values' && !state.valueTableOpened) { return { ok: false, reason: '값 표를 먼저 열어 확인해요. 그래프만 보고 넘어가면 안 돼요.', } } if (state.phase === 'explain' && state.selectedEvidence.length === 0) { return { ok: false, reason: '확인한 단서를 하나 이상 골라 근거를 남겨보세요.', } } if (state.phase === 'explain' && (!state.note.trim() \|\| state.note.includes('___'))) { return { ok: false, reason: '설명 문장의 빈칸을 모두 채워 주세요.', } } if (state.phase === 'repair' && !state.repairedAxis) { return { ok: false, reason: '축 설정을 확인한 뒤 ‘이 설정으로 고치기’를 눌러 주세요.', } } return { ok: true, next: PHASE_ORDER[idx + 1] } } export function useInvestigationState(mission: GraphCase) { const [state, setState] = useState | learner-text-candidate | long-or-dense, multiple-actions, technical-or-internal |
| src/features/graph-investigator/useInvestigationState.ts:50:16 | text | 먼저 목적과 그래프 형태를 골라보세요. | learner-text-candidate | — |
| src/features/graph-investigator/useInvestigationState.ts:57:16 | text | 먼저 두 그래프를 살펴보고, 차이가 더 크게 보이는 쪽을 골라보세요. | learner-text-candidate | — |
| src/features/graph-investigator/useInvestigationState.ts:63:16 | text | 값 표를 먼저 열어 확인해요. 그래프만 보고 넘어가면 안 돼요. | learner-text-candidate | — |
| src/features/graph-investigator/useInvestigationState.ts:69:16 | text | 확인한 단서를 하나 이상 골라 근거를 남겨보세요. | learner-text-candidate | — |
| src/features/graph-investigator/useInvestigationState.ts:75:16 | text | 설명 문장의 빈칸을 모두 채워 주세요. | learner-text-candidate | — |
| src/features/graph-investigator/useInvestigationState.ts:81:16 | text | 축 설정을 확인한 뒤 ‘이 설정으로 고치기’를 눌러 주세요. | learner-text-candidate | multiple-actions |
| src/features/graph-investigator/useInvestigationState.ts:107:8 | text | 차이가 더 크게 보이는 그래프 | learner-text-candidate | repeated-text |
| src/features/graph-investigator/useInvestigationState.ts:114:20 | text | ({ ...s, selectedPurpose: purpose, selectedChartType: chartType })) }, []) /** 목적을 고른 뒤 그래프 형태를 바꿔 비교할 수 있게 한다. */ const selectChartType = useCallback((chartType: NonNullable | learner-text-candidate | long-or-dense, technical-or-internal |
| src/lib/graphScale.ts:13:22 | text | tickStep는 0보다 커야 합니다. 받은 값: ${tickStep} | feedback-or-error | — |
| src/lib/graphScale.ts:16:22 | text | index는 0 이상이어야 합니다. 받은 값: ${index} | feedback-or-error | — |
| src/lib/graphScale.ts:28:34 | text | 눈금 한 칸은 0보다 커야 합니다. (입력: ${axis.tickStep}) | input | abstract-or-formal |
| src/lib/graphScale.ts:31:34 | text | 축 끝값은 시작값보다 커야 합니다. (시작 ${axis.min}, 끝 ${axis.max}) | learner-text-candidate | — |
| src/lib/graphScale.ts:34:59 | text | Math.round(tick * 1e9) / 1e9)) if (unique.size !== axis.labeledTicks.length) { return { ok: false, reason: '표시할 눈금 라벨에 중복 값이 있습니다.' } } for (const tick of axis.labeledTicks) { if (tick | learner-text-candidate | long-or-dense |
| src/lib/graphScale.ts:36:36 | text | 표시할 눈금 라벨에 중복 값이 있습니다. | learner-text-candidate | — |
| src/lib/graphScale.ts:40:38 | text | 눈금 라벨 ${tick}이 축 범위를 벗어났습니다. | learner-text-candidate | — |
| src/lib/graphScale.ts:46:20 | text | 눈금 라벨 ${tick}이 눈금 간격 ${axis.tickStep}에 맞지 않습니다. | learner-text-candidate | — |
| src/lib/graphScale.ts:80:11 | text | 잘린 축 | learner-text-candidate | — |
| src/lib/graphScale.ts:115:64 | text | 0 ? getLabeledTickValues(axis) : getTickValues(axis) if (ticks.length | learner-text-candidate | long-or-dense |
| src/lib/graphScale.ts:133:5 | text | 과장 정도 | learner-text-candidate | — |
| src/lib/graphScale.ts:139:47 | text | 커 보임 | learner-text-candidate | — |
| src/lib/graphScale.ts:160:22 | text | values가 비어 있습니다. | feedback-or-error | — |
| src/lib/graphScale.ts:170:35 | text | 0 ? actualRange / axisRange : 0 const maxBarRatio = valueToRatio(actualMax, axis) const minBarRatio = valueToRatio(actualMin, axis) // 강조 점수: 막대 높이 차이가 크고 축이 좁을수록 높다 (참고용 보조 지표) const emphasisScore = Math.max(0, Math.min(1, maxBarRatio - minBarRatio)) return { actualRange, actualMax, actualMin, axisRange, visibleRatio, startsAtZero: startsAtZero(axis), regularTicks: hasRegularTicks(axis), maxBarRatio, minBarRatio, emphasisScore, } } /** * 두 축 설정 중 어느 쪽이 같은 차이를 더 크게 보이게 하는지 (사양서 8절 미션1 질문). * emphasisScore가 더 큰 쪽이 "차이를 더 크게 느끼게 한다". */ export function pickMoreEmphasized( values: number[], a: AxisConfig, b: AxisConfig, bValues: number[] = values, ): { id: 'a' \| 'b' \| 'tie'; aScore: number; bScore: number } { const ia = computeImpression(values, a) const ib = computeImpression(bValues, b) const diff = Math.abs(ia.emphasisScore - ib.emphasisScore) if (diff | learner-text-candidate | long-or-dense, technical-or-internal |
| src/lib/graphScale.ts:191:27 | text | 차이를 더 크게 느끼게 한다 | learner-text-candidate | — |
| src/lib/graphValidation.ts:37:17 | text | ${where} / ${variant.displayName} | learner-text-candidate | missing-term-explanation, repeated-text, technical-or-internal |
| src/lib/graphValidation.ts:38:19 | text | 축 범위(${variant.axis.min}~${variant.axis.max})가 모든 값을 감싸지 못합니다. | learner-text-candidate | long-or-dense, technical-or-internal |
| src/lib/graphValidation.ts:45:17 | text | ${where} / ${variant.displayName} | learner-text-candidate | missing-term-explanation, repeated-text, technical-or-internal |
| src/lib/graphValidation.ts:60:17 | text | fairTarget 단위(${caseData.fairTarget.unit})가 미션 기본 단위(${caseData.unit})와 다릅니다. 의도적이면 무시. | learner-text-candidate | long-or-dense |
| src/lib/graphValidation.ts:72:19 | text | ${where} / ${variant.displayName} | learner-text-candidate | missing-term-explanation, repeated-text, technical-or-internal |
| src/lib/graphValidation.ts:73:21 | text | 정직한 변형인데 눈금이 2개 미만입니다. | learner-text-candidate | — |
| src/lib/graphValidation.ts:86:19 | text | ${where} / ${variant.displayName} | learner-text-candidate | missing-term-explanation, repeated-text, technical-or-internal |
| src/lib/graphValidation.ts:87:21 | text | 막대그래프의 정직한 변형이 0에서 시작하지 않습니다. 의도적이면 무시. | learner-text-candidate | — |
| src/lib/graphValidation.ts:98:17 | text | 비교 목적인데 막대그래프가 아닙니다. | learner-text-candidate | — |
| src/lib/graphValidation.ts:105:17 | text | 추세 목적인데 선그래프가 아닙니다. | learner-text-candidate | — |
| src/lib/graphValidation.ts:109:28 | text | 0이 아니면 무조건 틀림 | learner-text-candidate | repeated-text |
| src/lib/graphValidation.ts:110:30 | text | 무조건 틀 | learner-text-candidate | — |
| src/lib/graphValidation.ts:110:39 | text | 무조건 거짓 | learner-text-candidate | repeated-text |
| src/lib/graphValidation.ts:110:49 | text | 항상 거짓 | learner-text-candidate | — |
| src/lib/graphValidation.ts:110:58 | text | 항상 틀 | learner-text-candidate | — |
| src/lib/graphValidation.ts:117:21 | text | 문장 틀에 오개념 유발 문구가 있습니다: "${bad}" | learner-text-candidate | — |
| src/lib/graphValidation.ts:132:16 | text | 공정한 표현 | learner-text-candidate | — |
| src/lib/graphValidation.ts:153:63 | text | 축 시작값·끝값·눈금 간격을 다시 살펴봐요. | hint | — |
| src/lib/graphValidation.ts:158:19 | text | 축 범위가 모든 값을 감싸지 못합니다. | learner-text-candidate | — |
| src/lib/graphValidation.ts:161:40 | text | 0이 아니면 무조건 틀림 | learner-text-candidate | repeated-text |
| src/lib/graphValidation.ts:179:20 | text | 제시된 공정한 축 설정과 일치합니다. | learner-text-candidate | — |
| src/lib/graphValidation.ts:187:8 | text | 막대그래프는 0에서 시작하면 양을 비교하기 좋아요. (단, 선그래프는 목적에 따라 다를 수 있어요.) | learner-text-candidate | — |
| src/lib/graphValidation.ts:190:10 | text | 어떤 단서를 더 확인하면 좋을까요? 값 표와 축 범위를 다시 비교해 봐요. | learner-text-candidate | multiple-actions |
| src/lib/graphValidation.ts:196:13 | text | 더 크게 보이는 그래프 | learner-text-candidate | — |
| src/lib/graphValidation.ts:197:19 | text | 어떤 그래프가 차이를 더 크게 느끼게 하는가 | learner-text-candidate | — |
| src/lib/graphValues.ts:5:59 | text | @/types | learner-text-candidate | repeated-text |
| src/lib/graphValues.ts:19:22 | text | 지원하지 않는 단위 변환입니다: ${fromUnit} → ${toUnit} | feedback-or-error | — |
| src/lib/graphValues.ts:45:48 | text | (${unit}) | learner-text-candidate | — |
| src/lib/graphValues.ts:46:8 | text | ${caseData.valueAxisLabel} (${unit}) | learner-text-candidate | — |
| src/lib/unitConvert.ts:2:39 | text | 단위 변환은 값의 의미를 바꾸지 않는다 | learner-text-candidate | — |
| src/lib/unitConvert.ts:9:40 | text | = { mm: 1, cm: 10, m: 1000, } /** 문자열 단위가 길이 변환으로 지원되는지 확인한다. */ export function isLengthUnit(unit: string): unit is LengthUnit { return unit in TO_MM } /** 두 단위 간 변환 배율. convertUnit(120, 'm', 'cm') === 12000 */ export function convertUnit(value: number, from: LengthUnit, to: LengthUnit): number { if (!TO_MM[from]) throw new Error(`알 수 없는 단위: ${from}`) if (!TO_MM[to]) throw new Error(`알 수 없는 단위: ${to}`) const inMm = value * TO_MM[from] return inMm / TO_MM[to] } /** * 두 (값, 단위) 쌍이 같은 양을 가리키는지 (사양서 8절 미션3 핵심 - 단위가 달라도 비교 관계는 같다). * convertUnit(120, 'm', 'cm') 과 비교해 12000과 같은지. */ export function sameQuantity( valueA: number, unitA: LengthUnit, valueB: number, unitB: LengthUnit, ): boolean { return Math.abs(convertUnit(valueA, unitA, 'mm') - convertUnit(valueB, unitB, 'mm')) | feedback-or-error | long-or-dense, multiple-actions |
| src/lib/unitConvert.ts:22:38 | text | 알 수 없는 단위: ${from} | feedback-or-error | — |
| src/lib/unitConvert.ts:23:36 | text | 알 수 없는 단위: ${to} | feedback-or-error | — |
| src/lib/unitConvert.ts:41:13 | text | 배율만 | learner-text-candidate | — |
| src/types.ts:3:14 | text | 핵심 상태 | learner-text-candidate | — |
| src/types.ts:14:18 | text | 명 | learner-text-candidate | repeated-text |
| src/types.ts:14:23 | text | 개 | learner-text-candidate | repeated-text |
| src/types.ts:14:34 | text | 원 | learner-text-candidate | — |
| src/types.ts:16:17 | text | 재활용 병 수(개) | learner-text-candidate | abstract-or-formal, repeated-text |
| src/types.ts:21:16 | text | 눈금 사이의 중간 표시 | learner-text-candidate | — |
| src/types.ts:47:27 | text | 그래프 A | learner-text-candidate | repeated-text |
| src/types.ts:55:33 | text | 근거 형광펜 | learner-text-candidate | — |
| src/types.ts:70:23 | text | 사건 1. 잘린 축 사건 | learner-text-candidate | repeated-text |
| src/types.ts:75:20 | text | 1반 | learner-text-candidate | repeated-text |
| src/types.ts:75:25 | text | 2반 | learner-text-candidate | repeated-text |
| src/types.ts:75:30 | text | 3반 | learner-text-candidate | repeated-text |
| src/types.ts:75:35 | text | 4반 | learner-text-candidate | repeated-text |
| src/types.ts:89:28 | text | 공정한 축 | learner-text-candidate | — |
| src/types.ts:110:12 | text | 차이가 더 크게 보이는 그래프 | learner-text-candidate | repeated-text |
| test/dataIntegrity.test.ts:6:8 | text | 0이 아니면 무조건 틀림 | learner-text-candidate | repeated-text |
| test/dataIntegrity.test.ts:16:11 | text | 사양서 17절 완료조건: 튜토리얼 + 5개 미션 = 6개 | learner-text-candidate | — |
| test/dataIntegrity.test.ts:17:7 | text | 미션이 정확히 6개 있다 | learner-text-candidate | — |
| test/dataIntegrity.test.ts:21:7 | text | 미션 id가 고유하다 | learner-text-candidate | missing-term-explanation, technical-or-internal |
| test/dataIntegrity.test.ts:26:7 | text | 미션 0이 튜토리얼이다 | learner-text-candidate | — |
| test/dataIntegrity.test.ts:31:11 | text | 사양서 10.1: 동일 원자료 + 축 설정 변형 | learner-text-candidate | — |
| test/dataIntegrity.test.ts:32:7 | text | 각 미션의 모든 변형이 같은 values를 가리킨다 (값 배열 불변) | learner-text-candidate | — |
| test/dataIntegrity.test.ts:47:11 | text | 사양서 10.2 검수표 + 16.2 콘텐츠 검증 | learner-text-candidate | abstract-or-formal |
| test/dataIntegrity.test.ts:48:7 | text | 모든 미션이 검수를 통과한다 (치명적 이슈 없음) | learner-text-candidate | — |
| test/dataIntegrity.test.ts:58:7 | text | 사양서 16.2: "0이 아니면 무조건 틀림" 오개념 방지 문구가 없다 | learner-text-candidate | — |
| test/dataIntegrity.test.ts:68:11 | text | 사양서 8절 미션별 자료 정확성 | learner-text-candidate | — |
| test/dataIntegrity.test.ts:69:7 | text | 미션1: 재활용 병 48,50,52,54 | learner-text-candidate | abstract-or-formal |
| test/dataIntegrity.test.ts:77:7 | text | 미션2: 우유팩 0,10,20,30 / 변형B는 labeledTicks 사용 | learner-text-candidate | — |
| test/dataIntegrity.test.ts:83:7 | text | 미션3: 운동장 120,150,180 / A는 m, B는 cm | learner-text-candidate | — |
| test/dataIntegrity.test.ts:90:7 | text | 미션3: 단위 변환 후에도 같은 양 (사양서 15.1 값 의미 불변) | learner-text-candidate | — |
| test/dataIntegrity.test.ts:97:7 | text | 미션3: 그래프 B 표시값도 cm로 변환된다 | learner-text-candidate | — |
| test/dataIntegrity.test.ts:103:7 | text | 미션4: 도서 대출 40,42,44,46 / A 전체범위, B 좁은축 | learner-text-candidate | — |
| test/dataIntegrity.test.ts:111:7 | text | 미션5: 급식 선호도 12,15,16,17 | learner-text-candidate | — |
| test/dataIntegrity.test.ts:117:11 | text | 사양서 미션1·4: 인상과 실제 차이 분리 | learner-text-candidate | — |
| test/dataIntegrity.test.ts:118:7 | text | 미션1: 잘린 축(B)이 더 크게 보인다 (emphasisScore B > A) | learner-text-candidate | — |
| test/dataIntegrity.test.ts:128:7 | text | 미션4: 좁은 축(B)이 더 가파르게 보인다 | learner-text-candidate | — |
| test/dataIntegrity.test.ts:137:7 | text | isCorrectMoreEmphasized: 잘린 축 변형을 고르면 정답 | feedback-or-error | — |
| test/dataIntegrity.test.ts:144:7 | text | 미션2와 미션3은 단위·축 범위를 함께 보면 동점으로 판단한다 | learner-text-candidate | — |
| test/dataIntegrity.test.ts:150:11 | text | 사양서 9절: 수리 판정 (정답 하나가 아님) | feedback-or-error | — |
| test/dataIntegrity.test.ts:151:7 | text | 미션1: fairTarget으로 수리하면 인정 | learner-text-candidate | — |
| test/dataIntegrity.test.ts:157:7 | text | 미션4(선그래프): 0 시작이 아니어도 값 다 담으면 인정 (사양서 5.3절) | learner-text-candidate | — |
| test/dataIntegrity.test.ts:161:47 | text | 권 | learner-text-candidate | repeated-text |
| test/dataIntegrity.test.ts:161:59 | text | 대출 권수(권) | learner-text-candidate | repeated-text |
| test/dataIntegrity.test.ts:169:7 | text | 미션1(막대): 0 시작이 아닌 수리는 안내를 준다 (강제 아님) | instruction | — |
| test/dataIntegrity.test.ts:172:47 | text | 개 | learner-text-candidate | repeated-text |
| test/dataIntegrity.test.ts:172:59 | text | 재활용 병 수(개) | learner-text-candidate | abstract-or-formal, repeated-text |
| test/dataIntegrity.test.ts:180:11 | text | 사양서 9.2절: 설명 문장 틀 존재 | learner-text-candidate | — |
| test/dataIntegrity.test.ts:181:7 | text | 모든 미션에 최소 1개 문장 틀이 있다 | learner-text-candidate | — |
| test/dataIntegrity.test.ts:187:7 | text | 빈칸(___ 표시)이 포함되어 있다 | learner-text-candidate | — |
| test/dataIntegrity.test.ts:195:11 | text | 사양서 5.3절: 막대 vs 선 목적 부합 | learner-text-candidate | — |
| test/dataIntegrity.test.ts:196:7 | text | 비교 목적 미션은 막대그래프 | learner-text-candidate | — |
| test/dataIntegrity.test.ts:203:7 | text | 추세 목적 미션은 선그래프 | learner-text-candidate | — |
| test/graphScale.test.ts:20:11 | text | getTickValue (사양서 15.1) | learner-text-candidate | — |
| test/graphScale.test.ts:21:7 | text | min에서 시작해 tickStep 간격으로 눈금 값을 계산한다 | learner-text-candidate | — |
| test/graphScale.test.ts:27:7 | text | tickStep이 0 이하이면 에러를 던진다 (사양서 15.1 검증: tickStep > 0) | learner-text-candidate | abstract-or-formal |
| test/graphScale.test.ts:32:7 | text | 음수 index를 거부한다 | learner-text-candidate | — |
| test/graphScale.test.ts:38:7 | text | 유효한 축은 ok: true | learner-text-candidate | abstract-or-formal |
| test/graphScale.test.ts:38:30 | text | { const axis: AxisConfig = { min: 0, max: 60, tickStep: 10, unit: '개', label: 'x' } expect(validateAxisConfig(axis)).toEqual({ ok: true }) }) it('max | learner-text-candidate | long-or-dense, technical-or-internal |
| test/graphScale.test.ts:39:70 | text | 개 | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:39:82 | text | x | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:43:7 | text | max <= min이면 거부한다 (사양서 15.1 검증: max > min) | learner-text-candidate | abstract-or-formal |
| test/graphScale.test.ts:43:57 | text | { const axis: AxisConfig = { min: 50, max: 50, tickStep: 5, unit: '개', label: 'x' } const r = validateAxisConfig(axis) expect(r.ok).toBe(false) }) it('tickStep | learner-text-candidate | long-or-dense, technical-or-internal |
| test/graphScale.test.ts:44:70 | text | 개 | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:44:82 | text | x | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:49:7 | text | tickStep <= 0이면 거부한다 | learner-text-candidate | — |
| test/graphScale.test.ts:50:69 | text | 개 | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:50:81 | text | x | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:56:7 | text | tickStep 간격으로 눈금 배열을 만든다 | learner-text-candidate | — |
| test/graphScale.test.ts:57:70 | text | 개 | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:57:82 | text | x | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:61:7 | text | labeledTicks가 있어도 실제 눈금 전체를 반환한다 (미션2 중간눈금 변형) | learner-text-candidate | — |
| test/graphScale.test.ts:66:14 | text | 개 | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:67:15 | text | x | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:75:11 | text | valueToRatio (잘린 축 효과 - 사양서 미션1 핵심) | learner-text-candidate | — |
| test/graphScale.test.ts:76:7 | text | 0 시작 축에서 값 50/60 ≈ 0.833 | learner-text-candidate | — |
| test/graphScale.test.ts:77:70 | text | 개 | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:77:82 | text | x | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:81:7 | text | 잘린 축(46 시작)에서 값 50은 (50-46)/14 ≈ 0.286 (정직축보다 낮게 시작 → 막대가 더 큼) | learner-text-candidate | long-or-dense |
| test/graphScale.test.ts:82:70 | text | 개 | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:82:82 | text | x | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:86:7 | text | 축 범위 밖 값은 0~1로 클램프 | learner-text-candidate | — |
| test/graphScale.test.ts:87:69 | text | 개 | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:87:81 | text | x | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:92:7 | text | valueToPixel은 ratio * chartHeight | learner-text-candidate | — |
| test/graphScale.test.ts:93:71 | text | 개 | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:93:83 | text | x | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:100:64 | text | x | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:100:76 | text | y | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:101:65 | text | x | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:101:77 | text | y | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:104:7 | text | 일정한 간격 눈금은 regular | learner-text-candidate | — |
| test/graphScale.test.ts:105:68 | text | x | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:105:80 | text | y | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:108:7 | text | 불규칙 labeledTicks은 irregular (사양서 5.4절: 0,5,10,20 구분) | learner-text-candidate | long-or-dense |
| test/graphScale.test.ts:115:17 | text | y | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:122:11 | text | computeImpression (사양서 15.2) | learner-text-candidate | — |
| test/graphScale.test.ts:125:7 | text | 실제 최대-최소 차이를 계산한다 | learner-text-candidate | — |
| test/graphScale.test.ts:126:70 | text | 개 | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:126:82 | text | x | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:134:7 | text | 잘린 축은 visibleRatio가 더 크다 (같은 차이가 화면을 더 많이 채움) | learner-text-candidate | — |
| test/graphScale.test.ts:135:70 | text | 개 | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:135:82 | text | x | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:136:69 | text | 개 | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:136:81 | text | x | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:144:11 | text | pickMoreEmphasized (사양서 미션1 질문) | learner-text-candidate | — |
| test/graphScale.test.ts:145:7 | text | 잘린 축이 더 크게 보인다고 판정 | learner-text-candidate | — |
| test/graphScale.test.ts:147:70 | text | 개 | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:147:82 | text | x | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:148:69 | text | 개 | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:148:81 | text | x | learner-text-candidate | repeated-text |
| test/graphScale.test.ts:154:11 | text | 단위 변환 (사양서 8절 미션3, 15.1 - 값 의미 불변) | learner-text-candidate | — |
| test/graphScale.test.ts:155:7 | text | m → cm 변환: 120m = 12000cm | learner-text-candidate | — |
| test/graphScale.test.ts:160:7 | text | cm → mm 변환 | learner-text-candidate | — |
| test/graphScale.test.ts:164:7 | text | 같은 양 판정: 120m 와 12000cm는 같은 양 (사양서 미션3 핵심) | learner-text-candidate | — |
| test/graphScale.test.ts:169:7 | text | 왕복 변환으로 값 의미 불변 검증 | learner-text-candidate | abstract-or-formal |
| test/uiFlow.test.tsx:9:52 | text | import '@testing-library/jest-dom/vitest' import { describe, it, expect } from 'vitest' import { render, screen } from '@testing-library/react' import userEvent from '@testing-library/user-event' import { GraphInvestigatorApp } from '@/features/graph-investigator/GraphInvestigatorApp' import { InvestigationChart } from '@/features/graph-investigator/InvestigationChart' import { graphCases } from '@/data/graphCases' /** * 미션1(잘린 축) 진입 후 observe 단계를 통과하는 헬퍼. * observe 게이트: 그래프를 먼저 선택해야 check-values로 넘어감 (초등학생 참여 유도). * 이후 check-values 게이트까지 통과하면 explain 단계 도달. */ async function enterMission1ThroughObserve(user: ReturnType | learner-text-candidate | long-or-dense, multiple-conditions |
| test/uiFlow.test.tsx:23:84 | text | ) { await user.click(screen.getByRole('button', { name: /사건 1\. 잘린 축 사건/ })) // observe: 그래프 하나 선택 (게이트 통과). aria-label로 매칭. const selectBtn = screen.getAllByRole('button', { name: /차이가 더 크게 보이는 그래프로 선택/ })[0] await user.click(selectBtn) // observe → check-values await user.click(screen.getByRole('button', { name: /다음 단계로/ })) } async function completeExplainStep(user: ReturnType | button-or-action | long-or-dense, multiple-actions, technical-or-internal |
| test/uiFlow.test.tsx:24:38 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:26:42 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:29:38 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:32:76 | text | ) { await user.click(screen.getByRole('checkbox', { name: /실제 값 표 확인/ })) await user.click(screen.getByRole('checkbox', { name: /축이 0에서 시작하는지 확인/ })) const blanks = screen.getAllByRole('textbox') await user.type(blanks[0], '6개') await user.type(blanks[1], '작게') } async function enterRepairStep(user: ReturnType | learner-text-candidate | long-or-dense, multiple-actions |
| test/uiFlow.test.tsx:36:31 | text | 6개 | learner-text-candidate | — |
| test/uiFlow.test.tsx:37:31 | text | 작게 | learner-text-candidate | — |
| test/uiFlow.test.tsx:42:38 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:43:38 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:45:38 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:48:11 | text | 사양서 11.1절 시작 화면 | learner-text-candidate | — |
| test/uiFlow.test.tsx:49:7 | text | 제목과 안내, 6개 사건 카드가 렌더링된다 | instruction | — |
| test/uiFlow.test.tsx:51:30 | text | 그래프 눈금 수사대 | learner-text-candidate | repeated-text |
| test/uiFlow.test.tsx:53:49 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:54:32 | text | 사건 | learner-text-candidate | — |
| test/uiFlow.test.tsx:54:65 | text | 훈련소 | learner-text-candidate | — |
| test/uiFlow.test.tsx:59:7 | text | 업데이트 내역 버튼이 열리고 닫힌다 (사양서 11.3절) | learner-text-candidate | — |
| test/uiFlow.test.tsx:62:35 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:69:7 | text | 사건 1을 누르면 미션 화면으로 진입한다 | learner-text-candidate | — |
| test/uiFlow.test.tsx:72:34 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:74:30 | text | 사건 1. 잘린 축 사건 | learner-text-candidate | repeated-text |
| test/uiFlow.test.tsx:79:11 | text | 사양서 11.2절 미션 화면 - 그래프 비교 | learner-text-candidate | — |
| test/uiFlow.test.tsx:80:7 | text | 두 그래프 변형(A/B)이 중립적인 이름으로 렌더링된다 | learner-text-candidate | — |
| test/uiFlow.test.tsx:80:45 | text | { const case1 = graphCases[1] // 미션1 const { container } = render( | learner-text-candidate | long-or-dense |
| test/uiFlow.test.tsx:88:30 | text | 그래프 A | learner-text-candidate | repeated-text |
| test/uiFlow.test.tsx:94:7 | text | 주의 변형도 정답을 선노출하지 않고 그래프 B로 표시된다 | feedback-or-error | — |
| test/uiFlow.test.tsx:102:30 | text | 그래프 B | learner-text-candidate | repeated-text |
| test/uiFlow.test.tsx:105:7 | text | SVG에 접근성 title/desc가 있다 (사양서 12절 스크린리더) | learner-text-candidate | — |
| test/uiFlow.test.tsx:105:54 | text | { const case1 = graphCases[1] const { container } = render( | learner-text-candidate | long-or-dense, repeated-text |
| test/uiFlow.test.tsx:112:32 | text | title | learner-text-candidate | repeated-text |
| test/uiFlow.test.tsx:117:7 | text | 미션1에서 실제 값(48,50,52,54)이 차트에 라벨로 표시된다 | learner-text-candidate | — |
| test/uiFlow.test.tsx:117:52 | text | { const case1 = graphCases[1] const { container } = render( | learner-text-candidate | long-or-dense, repeated-text |
| test/uiFlow.test.tsx:129:7 | text | 미션2는 숫자 라벨이 없어도 전체 눈금선을 렌더링한다 | learner-text-candidate | — |
| test/uiFlow.test.tsx:129:44 | text | { const case2 = graphCases[2] const { container } = render( | learner-text-candidate | long-or-dense |
| test/uiFlow.test.tsx:139:7 | text | 미션3 Graph B는 변환된 cm 표시값을 사용한다 | learner-text-candidate | — |
| test/uiFlow.test.tsx:139:44 | text | { const case3 = graphCases[3] const { container } = render( | learner-text-candidate | long-or-dense |
| test/uiFlow.test.tsx:152:11 | text | observe 단계 선택 게이트 (초등학생 참여 유도) | learner-text-candidate | — |
| test/uiFlow.test.tsx:153:7 | text | 그래프를 선택하지 않으면 observe → check-values로 넘어갈 수 없다 | learner-text-candidate | multiple-conditions |
| test/uiFlow.test.tsx:156:40 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:158:40 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:163:7 | text | 그래프를 선택하면 observe 힌트가 완료 상태로 바뀐다 | hint | — |
| test/uiFlow.test.tsx:166:40 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:168:44 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:174:11 | text | 사양서 18절 위험 대응: 값 표 게이트 | learner-text-candidate | — |
| test/uiFlow.test.tsx:175:7 | text | 값 표를 열지 않으면 check-values → explain으로 넘어갈 수 없다 | learner-text-candidate | — |
| test/uiFlow.test.tsx:182:40 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:189:7 | text | 값 표를 열면 다음 단계로 넘어갈 수 있다 | learner-text-candidate | — |
| test/uiFlow.test.tsx:194:40 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:198:40 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:200:30 | text | 근거 모으기 | learner-text-candidate | repeated-text |
| test/uiFlow.test.tsx:204:11 | text | 미션별 선택과 설명 게이트 | learner-text-candidate | — |
| test/uiFlow.test.tsx:205:7 | text | m2에서 동점 선택지를 제공한다 | learner-text-candidate | — |
| test/uiFlow.test.tsx:208:40 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:209:30 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:212:7 | text | m5에서 목적과 그래프 형태를 먼저 선택한다 | learner-text-candidate | — |
| test/uiFlow.test.tsx:215:40 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:216:40 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:222:7 | text | 근거와 설명 문장을 남기지 않으면 explain 단계를 통과할 수 없다 | learner-text-candidate | — |
| test/uiFlow.test.tsx:226:40 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:227:40 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:228:40 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:231:40 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:236:11 | text | 사양서 9절: 근거 선택 + 설명 문장 | learner-text-candidate | — |
| test/uiFlow.test.tsx:237:7 | text | 근거 체크하면 설명이 나타나고 피드백이 업데이트된다 | learner-text-candidate | — |
| test/uiFlow.test.tsx:241:40 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:242:40 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:252:7 | text | 문장 틀 빈칸이 렌더링된다 | learner-text-candidate | — |
| test/uiFlow.test.tsx:256:40 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:257:40 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:265:11 | text | 사양서 11.1절 축 수리 화면 | learner-text-candidate | — |
| test/uiFlow.test.tsx:266:7 | text | 축 수리 패널에 시작값/끝값/눈금/단위 입력이 있다 | input | abstract-or-formal |
| test/uiFlow.test.tsx:271:30 | text | 공정한 그래프로 고치기 | learner-text-candidate | repeated-text |
| test/uiFlow.test.tsx:278:7 | text | 0 시작 공정한 축으로 고치면 인정 피드백이 나온다 | learner-text-candidate | — |
| test/uiFlow.test.tsx:286:40 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:292:11 | text | 사양서 11.1절 결과 카드 | learner-text-candidate | — |
| test/uiFlow.test.tsx:293:7 | text | reflect 단계에서 수사 기록 카드가 렌더링된다 | learner-text-candidate | — |
| test/uiFlow.test.tsx:297:40 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:298:40 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:300:30 | text | 수사 기록 카드 | learner-text-candidate | repeated-text |
| test/uiFlow.test.tsx:305:11 | text | 사양서 12절 접근성 | learner-text-candidate | — |
| test/uiFlow.test.tsx:306:7 | text | 모든 상호작용 요소가 키보드로 접근 가능하다 (버튼/체크박스 역할) | learner-text-candidate | — |
| test/uiFlow.test.tsx:308:42 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:312:31 | text | BUTTON | button-or-action | repeated-text, technical-or-internal |
| test/uiFlow.test.tsx:316:7 | text | phase 표시기에 aria-current가 활성 단계에 표시된다 | learner-text-candidate | missing-term-explanation, technical-or-internal |
| test/uiFlow.test.tsx:316:57 | text | { const user = userEvent.setup() render( | learner-text-candidate | — |
| test/uiFlow.test.tsx:319:40 | text | button | button-or-action | repeated-text |
| test/uiFlow.test.tsx:320:57 | text | 수사 단계 | learner-text-candidate | repeated-text |
| test/uiFlow.test.tsx:321:49 | text | [aria-current="step"] | learner-text-candidate | repeated-text, technical-or-internal |
| test/uiFlow.test.tsx:322:43 | text | 1. 그래프 관찰 | learner-text-candidate | repeated-text |
| test/uiFlow.test.tsx:325:7 | text | 낙인 없는 문구 사용: "왜 틀렸"이 없다 (사양서 12절) | feedback-or-error | shaming-tone |

## Limitations

- Candidates are triage signals, not an automatic grade-level or readability certification.
- Static scanning can miss runtime-composed text, fetched content, canvas/image text, and some template syntax.
- Every candidate requires rendered-state, target-grade, learning-intent, and curriculum-accuracy review.
- This command reads source files and writes only the optional report path; it never rewrites source files.

## Configuration

- Extensions: `.astro, .cjs, .htm, .html, .js, .jsx, .mjs, .svelte, .ts, .tsx, .vue`
- Excluded directories: `.git, .next, .nuxt, .parcel-cache, .turbo, .vite, build, coverage, dist, node_modules, out, target, vendor`
