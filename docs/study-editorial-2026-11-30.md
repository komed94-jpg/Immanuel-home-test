# 성경공부 썸네일 — 교재·레퍼런스·소재 근거

작성일: 2026-11-30. 이 문서는 제작 과정의 연구·출처 기록이며, 방문자에게 노출할 안내 문구가 아니다. 새 그림 25개의 제작·원본 시각 검토·WebP 변환과 코드 연결을 마쳤고, 정적 검증 및 Next.js 빌드가 통과했다. 생성 프롬프트는 `docs/study-editorial-prompts.json`에 기록했다. 아래에는 교재·디자인 근거와 현재까지 확인한 결과를 구분해 적는다. 배포된 테스트 Preview와 실제 UI 검수는 아직 대기 상태다.

## 1. 이번 수정의 기준과 범위

사용자는 앞선 실사 썸네일을 거절하고, 실제 교재 내용과 교재에 있는 이미지를 확인한 뒤 내용에 맞는 세련된 비실사 디자인을 요구했다. 이어 임의의 취향으로 만들기 전에 실제 디자인 레퍼런스를 공부하라고 명시했다. 교재 확인 → 공식 출판사·제작자의 사례 확인 → 소재 선정 → 제작을 마쳤으며, 실제 페이지 확인을 남겨 두었다.

- 사진 같은 인물·카페·노트북 장면 대신, 해당 교재의 한두 가지 핵심을 읽을 수 있는 편집 일러스트를 사용한다.
- 새 자산의 위치는 `public/images/study-editorial/`, 웹 경로는 `/images/study-editorial/`이다. 외부 표지·삽화를 복사하거나 잘라서 제품 이미지로 사용하지 않는다. 외부 작업은 구성과 제작 방법의 연구 자료이며, 새 그림은 별도로 제작한다.
- Sunday 본문과 Loving Jesus의 교재 소개·역사자료 영역에 있는 기존 이미지는 원본 그대로 보존한다. 신규 썸네일과 원본 교재 자료를 구분한다.
- **1권·2권·분별 교재의 본문 데이터에는 삽입 이미지가 없다.** 이들 신규 그림의 근거는 실제 본문의 표현·성경 본문·핵심 논지다. 기존 삽화를 재사용한 것처럼 설명하지 않는다.
- 홈과 `/way` 및 그 하위 본문·기능·공유 자산은 변경 범위에 포함하지 않는다. 성경공부 목록의 **‘임마누엘의 길’ 소개 카드**에는 별도의 새 그림 `way-confessions.webp`를 사용한다. 이는 `/way` 경로 변경을 뜻하지 않는다. `/bible-study/immanuel-way` 교재 기능도 보존한다.
- 노란 버튼의 일관성, 카드 링크, 교재 이동과 기록 기능은 기존 작업 요구와 함께 최종 화면에서 확인해야 한다. 이 문서 작성 단계에서 통과한 것으로 기록하지 않는다.

## 2. 실제 레퍼런스에서 확인한 것

‘관찰·공식 설명’은 확인한 출처의 내용이다. ‘적용 판단’은 그 근거를 이번 교재에 연결한 제작 결정이며, 출처가 이 프로젝트에 제안한 디자인이 아니다.

| 출처 | 관찰·공식 설명 | 이번 작업의 적용 판단 |
| --- | --- | --- |
| [R1 · IVP Cover Design Process](https://ivpress.com/your-publishing-playbook/book-development/cover-design-process) | 출판사는 표지에 모든 주제를 넣지 말고 한 가지, 많아도 두 가지 핵심을 전달하라고 안내한다. 독자가 출발하는 정서와 연결하고, 관심을 끌되 지나치게 설명하지 않는 구성을 강조한다. | 여러 교리·장면·아이콘을 한 카드에 쌓지 않는다. 제목은 웹 텍스트로 두고 그림에는 하나의 중심 도상을 남긴다. |
| [R2 · IVP, Finding Freedom in Constraint](https://www.ivpress.com/finding-freedom-in-constraint) | 실제 표지는 옅은 세이지 바탕에 황토·오렌지·노랑으로 겹친 불꽃/아치 도상 하나를 크게 배치한다. 제목은 아래에 별도 여백을 갖는다. | 큰 실루엣과 제한된 색의 관계를 참고한다. 분별 교재는 감정의 뜨거움으로 판정하는 일을 경계하므로 불꽃 자체를 전체 과정의 상징으로 복제하지 않는다. |
| [R3 · Crossway 제작 설명](https://www.crossway.org/articles/how-we-illuminated-all-66-books-of-the-bible/) | 작가와 연구팀이 성경 각 권의 사건·주제·상징을 조사해 삽화를 만들었다. 요한복음의 우슬초는 십자가 장면에서 선택한 소재라고 설명한다. | ‘기독교 이미지처럼 보이는가’보다 ‘이 소재가 교재 어디에서 나오는가’를 먼저 확인한다. |
| [R4 · ESV Illuminated Bible Illustration Index](https://www.illuminatedbible.org/illustration-index) | 실제로 본 에스겔 삽화는 중심의 심장과 뻗는 식물을 금색 한 색으로 표현한다. 공식 해설은 에스겔 36장의 새 마음과 연결한다. 시편은 시편 42장의 사슴과 물을, 요한복음은 우슬초·가시·못 등을 같은 인쇄 언어로 표현한다. 이 자료는 **권별 본문 시작 삽화**다. | 동일한 색·선·질감을 공유하면서 각 교재의 고유 소재를 유지한다. 작은 카드에서는 원본의 세부를 그대로 옮기지 않고 주요 형태만 남긴다. |
| [R5 · BibleProject, Generosity](https://bibleproject.com/videos/generosity/) | 공식 설명은 하나님을 풍성하게 대접하는 주인으로 소개하고, 인간의 움켜쥠과 예수님의 자기 내어 주심을 연결한다. 시각 자료는 평면 형태와 색, 간결한 인물·사물의 동작으로 이야기를 전달한다. | Sunday의 식탁·나눔·섬김은 식사 사진의 분위기보다 ‘받은 것을 나눈다’는 관계와 동작이 읽히도록 한다. |
| [R6 · BibleProject, Public Reading of Scripture](https://bibleproject.com/videos/public-reading-scripture/) | 성경을 공동체가 함께 읽고 듣는 실천을 다룬다. 그림과 장면은 책을 혼자 소유하는 모습보다 함께 말씀을 접하는 관계를 설명한다. | `reading-pages`와 말씀 관련 그림에서 책은 소품이 아니라 읽기·듣기의 중심이다. |
| [R7 · BibleProject, How to Read the Bible](https://bibleproject.com/videos/collections/how-to-read-the-bible/) | 공식 시리즈는 성경의 문학 양식·이야기·배경·설계 패턴을 구분하며 읽는 방법을 설명한다. 각 주제가 분명히 구별되면서 시리즈 안에서 연결된다. | 읽기·질문·기록·순종을 같은 노트 사진으로 처리하지 않고, 서로 다른 행동을 같은 시각 체계 안에서 구분한다. |
| [R8 · 한국 IVP, 1세기 그리스도인의 하루 이야기](https://ivp.co.kr/books/book_detail.html?book=s01&idx=1823) | 공식 소개는 가족·일·사회생활 속 신앙을 다루며, 강연경 작가의 판화와 당시 일상생활을 보여 주는 그림을 설명한다. 조사 과정에서 표지의 비실사 인물·생활 장면도 확인했다. | 주일의 교제·섬김·증언을 과장된 표정의 인물 실사 대신, 생활 속 관계가 읽히는 절제된 그림으로 옮긴다. 특정 작가의 그림을 복사하거나 동일한 장면으로 재현하지 않는다. |

### 참고에서 제외하거나 제한한 접근

실제 확인한 사진 중심 표지·인테리어 자료는 이번 비실사 그림의 주 기준에서 제외했다. 식물·고서·새 등 장식이 많은 표지에서는 제목과 그림의 공간 구분만 참고했다. 외부 표지의 서체 배치, 장식 프레임, 인물·식물 형태를 그대로 옮기는 작업이 아니다.

## 3. 교재 근거와 원본 이미지

| ID | 확인한 소스 | 확인 결과 |
| --- | --- | --- |
| S1 | `lib/sunday-course.ts`, `app/bible-study/sunday/page.tsx`, `public/images/sunday/1.jpg`–`6.jpg` | 과정 소개 원본 `public/images/sunday/1.jpg`는 서울 동네를 향해 열린 문을 보여 주며, `sunday-door`의 소재 근거다. 5과는 부활과 주일 / 말씀의 떡 / 교제의 떡 / 받은 사랑으로 섬김 / 삶으로 하나님 증언을 다룬다. 본문 이미지 `/images/sunday/2.jpg`–`6.jpg`에서 각각 빈 무덤, 성경과 손, 함께하는 식사, 음식을 전달하는 돌봄, 생활 공간의 소재를 확인했다. 원본 이미지는 수정하지 않았다. |
| S2 | `data/loving-jesus.json`, `lib/loving-jesus-course.ts`, `app/bible-study/loving-jesus/page.tsx` | 8주 과정은 읽기·묻기·기록·순종의 습관을 다룬다. 소개 페이지의 위클리프·틴데일과 박해 관련 기존 자료는 `public/images/loving-jesus/wycliffe.jpg`, `tyndale.jpg`, `wycliffe-exile.jpg`, `tyndale-martyrdom.jpg`다. 역사자료 영역에 남겨 두며, 8주 학습 데이터 자체에 이미지가 있다고 표현하지 않는다. |
| S3 | `lib/bible-study.ts` | 1권: 학습된 죄책감, 중생, 행위와 은혜, 먼저 주어진 사랑, 긍휼, 영광, 성화, 삶의 예배. 이미지 타입 정의는 있으나 실제 과정 데이터에 삽입 이미지가 없다. |
| S4 | `lib/bible-study-book-two.ts` | 2권: 묻어두기에서 직면·인정·분별·애도·재해석·관계·다시 살아가기로 진행한다. 아버지의 긍휼한 시선과 상처가 위로의 통로가 되는 삶이 중심이다. 삽입 이미지가 없다. |
| S5 | `lib/bible-study-discernment.ts`, `app/bible-study/discernment-to-love/DiscernmentWorkbook.tsx`, `DiscernmentLessonTwoWorkbook.tsx`–`DiscernmentLessonSevenWorkbook.tsx`, 같은 경로의 `lesson-eight/`, `lesson-nine/`, `lesson-ten/` | 10과 본문에는 삽입 이미지가 없다. 내려놓는 저울, 돌판에서 마음판, 성령의 다섯 방향, 성경의 기준, 같은 단어와 다른 구조, 인격과 기능, 인간의 책임이라는 실제 내용을 소재로 삼는다. |
| S6 | `lib/discipleship.ts`, `app/discipleship/page.tsx`, `data/immanuel.ts`의 `slug: "growth"` | 인식→직면→회개→치유→재해석→훈련→관계 변화→사명 회복. 본문은 말씀에 뿌리내림, 성품과 맡겨진 일의 균형, 삶의 열매를 설명한다. `data/immanuel.ts`는 Way와 공유하는 내용이므로 이 그림 작업을 위해 수정하지 않는다. |
| S7 | `lib/bible-study-immanuel-way.ts`, `app/bible-study/immanuel-way/page.tsx`, `public/images/study/immanuel-way.webp` | 12개 신앙고백을 성경으로 살피고 관찰·해설·분별·실천·기도로 연결하는 교재다. 기존 `public/images/study/immanuel-way.webp`의 바위 사이 길을 소재로 참고해 새 비실사 그림을 만들었다. 새 그림은 성경공부 목록의 소개 카드에만 적용했으며, 원본 이미지와 Way 경로·본문·기능은 수정하지 않았다. |

## 4. 신규 자산 25개와 선정 이유

아래 파일은 모두 `public/images/study-editorial/`에 저장했다. 표의 소재 설명은 교재에 근거한 선정 이유이며, 완료된 검증과 남은 확인 사항은 6절에 기록했다.

| 파일 | 주 사용처 | 내용·소재의 근거 |
| --- | --- | --- |
| `sunday-door.webp` | Sunday 과정 소개 | 기존 `public/images/sunday/1.jpg`의 서울 동네를 향한 열린 문을 소재로 참고했다. 주일을 먼저 구별한 시간으로 받아들이고 생활로 나아가는 도입을 새 비실사 그림으로 표현했다. 원본은 수정하지 않았다. [S1] |
| `sunday-resurrection.webp` | Sunday 1과 | 그리스도인이 주일에 모이는 부활의 이유. 원본 빈 무덤 이미지와 1과 본문에서 소재를 확인한다. [S1] |
| `sunday-word-bread.webp` | Sunday 2과 | ‘말씀의 떡’과 생명의 떡이신 그리스도. 책·떡의 연결은 과의 실제 표현에서 나온다. [S1] |
| `sunday-table.webp` | Sunday 3과 | 신령한 교제의 떡, 받은 생명을 함께 나누는 공동체. 원본 함께 먹는 식사 장면과 연결한다. [S1] |
| `sunday-service.webp` | Sunday 4과 | 받은 사랑이 주중의 섬김으로 이어진다. 원본의 음식 전달과 돌봄을 비실사 형태로 해석한다. [S1] |
| `sunday-witness.webp` | Sunday 5과 | 멈춤과 예배, 한 주의 생활로 살아 계신 하나님을 드러냄. 원본 생활 공간과 본문의 증언을 근거로 한다. [S1] |
| `reading-pages.webp` | 말씀 읽기 소개, Loving 2과 | 정한 시간과 자리로 돌아와 천천히 본문을 읽는 습관. 펼친 책/페이지는 실제 학습 행동의 소재다. [S2] |
| `loving-record.webp` | Loving 과정 소개, 6과 | 말씀·질문·감사·오늘의 순종을 기록함. 원고·기록 도구는 6과의 기록법과 성경이 전해진 역사에 연결한다. [S2] |
| `loving-confession.webp` | Loving 1과 | 말과 종교 활동만으로 예수님과의 관계를 증명할 수 없으며 말씀을 향한 순종의 방향을 살핀다. [S2] |
| `loving-foundation.webp` | Loving 3과 | 두 집과 반석/모래의 기초. 폭풍은 이미 세운 기초를 드러낸다는 마태복음 7장의 본문을 사용한다. [S2] |
| `loving-question.webp` | Loving 4과 | 관찰→문맥 안의 질문→삶의 적용. 질문은 임의의 생각을 넣기보다 본문이 말하는 것을 보도록 돕는다. [S2] |
| `loving-obedience.webp` | Loving 5·8과 | 예수님의 말씀을 지키는 삶과 구체적인 한 가지 순종. 순종으로 사랑을 사는 것이 아니라 먼저 받은 사랑에 응답한다. [S2] |
| `loving-abiding.webp` | Loving 7과 | 말씀을 잠깐 방문하지 않고 생각·판단·선택이 머무는 집으로 삼음. 거함과 다시 돌아옴이 실제 본문 표현이다. [S2] |
| `discernment-freedom.webp` | 분별 과정 소개, 1·3과 | 나와 남을 재던 잣대·열두 저울을 내려놓음. 저울을 권위 있는 심판의 도구로 미화하지 않는다. [S5] |
| `discernment-experience.webp` | 분별 2과 | 뜨거움·눈물·몸의 반응 등의 현상만으로 참과 거짓을 판정할 수 없음. 체험 자체를 가짜라고 단정하는 표식도 피한다. [S5] |
| `discernment-heart.webp` | 분별 4과 | 새 언약의 표지가 돌판에서 마음판으로 옮겨짐. 하나님이 새 마음과 영을 주신다는 본문과 연결한다. [S5] |
| `discernment-spirit.webp` | 분별 5·6과 | 그리스도·회개·성경·진리·사랑의 다섯 방향은 별개 점수표가 아니라 한 분 성령의 일하심이며, 사랑이 중심이다. [S5] |
| `discernment-scripture.webp` | 분별 7과 | 지도자·체험·영적 음성을 기록된 성경 아래에서 검토함. 성경은 특정 인물의 암호책이나 독점물이 아니다. [S5] |
| `discernment-truth.webp` | 분별 8과 | 같은 신앙 단어에 다른 전제와 구원 구조가 들어갈 수 있음. 자기 확신보다 진리를 사랑하고 교정받는 태도. [S5] |
| `discernment-personhood.webp` | 분별 9과 | 몸과 인격적 관계·책임을 예측·정보 복제·기능적 응답과 구분한다. 기술의 성능으로 언약적 인격을 선언하지 않는다. [S5] |
| `discernment-responsibility.webp` | 분별 10과 | 성경 검증·인간 책임·공동체·개인정보·약자 보호·투명한 AI 사용. 사람과 책이 중심이며 기술은 도구의 자리에 둔다. [S5] |
| `basic-grace.webp` | 1권 과정 소개 | 실패와 행위로 사랑을 얻는 체계에서 벗어나 먼저 주어진 은혜와 사랑 위에 선다. 상징은 본문 해석이며 기존 삽화의 재사용이 아니다. [S3] |
| `basic-healing.webp` | 2권 과정 소개 | 아픔을 감추는 것과 치유를 구분하고, 진실·애도·긍휼을 거쳐 위로를 나누는 삶으로 향한다. 찢어진 종이를 금빛 실로 잇는 추상적 회복의 비유이며, 인물이나 손을 그린 장면이 아니다. [S4] |
| `growth-roots.webp` | 성장/제자훈련 소개 | 말씀에 깊이 뿌리내리고 성품과 맡겨진 일이 함께 자라 삶의 열매를 맺는다는 본문의 식물 표현. [S6] |
| `way-confessions.webp` | 성경공부 목록의 임마누엘의 길 카드 | 12개 고백을 성경으로 확인하고 삶으로 응답하는 과정. 기존 `public/images/study/immanuel-way.webp`의 바위 사이 길을 소재로 참고한 새 비실사 그림을 목록 카드에만 적용했다. 원본 이미지와 Way 경로·본문·기능은 수정하지 않았다. [S7] |

## 5. 23개 과 카드의 명시적 매핑

각 값의 접미사는 `.webp`다. 이미지 경로의 존재와 코드상 학습 링크 보존은 검증했으며, 실제 화면의 크롭과 클릭 동작은 Preview에서 확인할 예정이다.

| 과정 | 과 | 제목 | 자산 |
| --- | --- | --- | --- |
| Sunday | 1 | 유대교의 안식일과 그리스도인의 주일은 무엇이 다른가 | `sunday-resurrection` |
| Sunday | 2 | 말씀의 떡을 먹어야 믿음으로 살아간다 | `sunday-word-bread` |
| Sunday | 3 | 신령한 교제의 떡을 먹으며 함께 살아간다 | `sunday-table` |
| Sunday | 4 | 먹었으니 섬긴다, 그 섬김이 예배다 | `sunday-service` |
| Sunday | 5 | 안식일과 주일은 살아 계신 하나님을 증거한다 | `sunday-witness` |
| Loving Jesus | 1 | 나는 정말 예수님을 알고 있는가 | `loving-confession` |
| Loving Jesus | 2 | 말씀을 읽는 사람 | `reading-pages` |
| Loving Jesus | 3 | 나는 어디에 인생을 세우고 있는가 | `loving-foundation` |
| Loving Jesus | 4 | 말씀 앞에서 묻는 사람 | `loving-question` |
| Loving Jesus | 5 | 예수님을 어떻게 사랑하는가 | `loving-obedience` |
| Loving Jesus | 6 | 말씀을 마음에 기록하는 사람 | `loving-record` |
| Loving Jesus | 7 | 말씀과 함께 살아가는 사람 | `loving-abiding` |
| Loving Jesus | 8 | 말씀을 순종하는 사람 | `loving-obedience` |
| 분별 | 1 | 분별은 정죄가 아니라 자유를 위한 것이다 | `discernment-freedom` |
| 분별 | 2 | 체험으로 판단할 수 없습니다 | `discernment-experience` |
| 분별 | 3 | 신앙생활의 모양으로 판단할 수 없습니다 | `discernment-freedom` |
| 분별 | 4 | 새 언약 — 하나님은 왜 마음에 새기셨는가 | `discernment-heart` |
| 분별 | 5 | 하나님만 하실 수 있는 일 | `discernment-spirit` |
| 분별 | 6 | 사랑은 왜 마지막 기준이며 중심인가 | `discernment-spirit` |
| 분별 | 7 | 성경은 왜 절대적인 기준인가 | `discernment-scripture` |
| 분별 | 8 | 같은 말을 한다고 같은 진리는 아닙니다 | `discernment-truth` |
| 분별 | 9 | AI는 언약의 당사자가 될 수 있는가 | `discernment-personhood` |
| 분별 | 10 | AI를 어떻게 사용해야 하는가 | `discernment-responsibility` |

### 의도적인 소재 재사용

Loving 5·8과는 사랑을 얻기 위한 공로가 아닌 사랑에 대한 응답으로서의 순종을 함께 다루므로 `loving-obedience`를 공유한다. 분별 1·3과는 잘못된 저울을 내려놓는 같은 흐름, 5·6과는 성령의 다섯 방향과 그 중심인 사랑을 이어 설명하므로 각각 `discernment-freedom`, `discernment-spirit`를 공유한다. 단순히 빈자리를 채우기 위한 재사용이 아니다. Sunday의 다섯 과는 서로 다른 소재를 사용한다.

## 6. 제작·검증 결과와 남은 확인

### 완료한 검증

| 항목 | 확인 결과 |
| --- | --- |
| 생성 기록 | 정확한 생성 프롬프트와 참조 자료를 `docs/study-editorial-prompts.json`에 기록했다. |
| 원본 시각 검토 | 교재 내용 점검을 나누어 맡은 두 검토자가 원본 그림 25장을 모두 실제로 열어 확인했다. 본문과의 부합, 비실사 표현, 중대한 형태·문자 오류 검토를 통과했다. |
| 최종 이미지 파일 | WebP 25개, 각 1200 × 751px. 파일 크기 합계는 **2,465,096바이트**다. |
| 이미지 참조 | 코드의 이미지 참조 40개가 가리키는 파일이 모두 존재한다. 이는 파일 존재 확인이며 브라우저의 실제 로딩 검수와 구분한다. |
| 정적 코드 검사 | 변경 대상 TSX 파일 6개의 ESLint 검사와 `git diff --check`가 통과했다. |
| 변경 범위 비교 | 기준 커밋 `4756d0b`와의 AST 비교에서 이미지 경로·대체 텍스트(`alt`)·위치(`position`) 외의 내용·링크·논리가 동일함을 확인했다. |
| 빌드 | 로컬 `DATABASE_URL`을 제외한 환경에서 Next.js 118페이지 빌드가 성공했다. 이 결과는 실제 배포 환경이나 데이터베이스 연결 검증을 뜻하지 않는다. |

### 병행 변경 보존

원격 브랜치에 추가된 `cbffd57`의 SVG 표지 표현을 확인한 후, 해당 커밋을 기준으로 `work/study-editorial-references-20261130` 브랜치를 분리했다. 신규 `StudyCover.tsx`와 CSS 파일은 보존했다. 6페이지는 이번 일러스트를 사용한다. 표지 밖 링크 39곳, 콘텐츠 176개, Workbook 호출 14곳, 메타데이터는 병행 변경 전후 동일함을 확인했다.

### 아직 대기 중인 검수

- 배포된 테스트 Preview의 주소·리비전·배포 상태 확인.
- 데스크톱·모바일에서 이미지 로딩과 크롭, 제목 가독성, 노란 버튼의 일관성 확인.
- 실제 카드 클릭, 교재 이동과 기록 기능의 UI 동작 확인.

원본 교재 이미지와 Home·Way·공유 자산을 수정하지 않는 범위로 작업했다. 화면·Preview 검수는 실제 확인 후 결과를 추가하며, 위 정적 검사와 빌드만으로 실배포나 UI 검수 완료를 기록하지 않는다.
