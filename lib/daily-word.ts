export const DAILY_WORD_HOUR_KST = 4;
export const DAILY_WORD_MINUTE_KST = 30;

type DailyWordSeed = {
  title: string;
  scripture: string;
  revisedKoreanText: string;
  newKoreanTranslationText: string;
  nivText: string;
  message: string;
  application: string;
  prayer: string;
};

const seeds: DailyWordSeed[] = [
  {
    title: "하나님이 함께하시는 오늘",
    scripture: "이사야 41:10",
    revisedKoreanText: "두려워하지 말라 내가 너와 함께 함이라 놀라지 말라 나는 네 하나님이 됨이라 내가 너를 굳세게 하리라 참으로 너를 도와 주리라 참으로 나의 의로운 오른손으로 너를 붙들리라",
    newKoreanTranslationText: "내가 너와 함께 있으니, 두려워하지 말아라. 내가 너의 하나님이니, 떨지 말아라. 내가 너를 강하게 하겠다. 내가 너를 도와주고, 내 승리의 오른팔로 너를 붙들어 주겠다.",
    nivText: "So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.",
    message: "하나님은 두려움이 사라진 뒤에 우리를 찾아오시는 분이 아닙니다. 두려움 한가운데 있는 백성에게 ‘내가 너와 함께한다’고 먼저 말씀하십니다. 믿음은 상황을 부인하는 태도가 아니라, 상황보다 가까이 계시는 하나님을 바라보는 선택입니다.",
    application: "오늘 마음을 무겁게 하는 한 가지를 적고, 그 일보다 먼저 ‘하나님이 나와 함께하신다’는 사실을 세 번 천천히 고백해 보십시오.",
    prayer: "함께하시는 하나님, 두려움보다 주님의 임재를 더 크게 보게 하시고 오늘의 걸음을 붙들어 주옵소서.",
  },
  {
    title: "새 힘을 얻는 기다림",
    scripture: "이사야 40:31",
    revisedKoreanText: "오직 여호와를 앙망하는 자는 새 힘을 얻으리니 독수리가 날개치며 올라감 같을 것이요 달음박질하여도 곤비하지 아니하겠고 걸어가도 피곤하지 아니하리로다",
    newKoreanTranslationText: "오직 주님을 소망으로 삼는 사람은 새 힘을 얻으리니, 독수리가 날개를 치며 솟아오르듯 올라갈 것이요, 뛰어도 지치지 않으며, 걸어도 피곤하지 않을 것이다.",
    nivText: "but those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.",
    message: "성경의 기다림은 아무것도 하지 않는 체념이 아닙니다. 하나님을 바라보며 내 힘의 한계를 인정하고, 그분이 주시는 힘으로 다시 일어서는 신뢰입니다. 주님을 앙망하는 사람은 지치지 않는 사람이 아니라 지칠 때 힘의 근원을 다시 찾는 사람입니다.",
    application: "서두르며 결정하려던 일을 잠시 멈추고, 10분 동안 기도한 뒤 오늘 해야 할 가장 중요한 한 걸음만 정하십시오.",
    prayer: "주님, 조급함을 내려놓고 주님을 기다리게 하시며 필요한 새 힘을 공급하여 주옵소서.",
  },
  {
    title: "말씀이 비추는 길",
    scripture: "시편 119:105",
    revisedKoreanText: "주의 말씀은 내 발에 등이요 내 길에 빛이니이다",
    newKoreanTranslationText: "주님의 말씀은 내 발의 등불이요, 내 길의 빛입니다.",
    nivText: "Your word is a lamp for my feet, a light on my path.",
    message: "등불은 먼 길 전체를 한 번에 보여주지 않지만 다음 걸음을 분명히 비춥니다. 하나님의 말씀도 우리의 모든 궁금증을 즉시 풀어 주기보다 오늘 순종해야 할 길을 밝혀 줍니다. 작은 순종이 쌓일 때 삶의 방향이 하나님께 맞추어집니다.",
    application: "오늘 읽은 말씀에서 즉시 순종할 수 있는 한 문장을 선택하고, 하루가 끝나기 전에 행동으로 옮기십시오.",
    prayer: "말씀의 빛으로 제 생각과 선택을 비추시고, 보이는 만큼 충실히 순종하게 하옵소서.",
  },
  {
    title: "염려를 맡기는 기도",
    scripture: "빌립보서 4:6-7",
    revisedKoreanText: "아무 것도 염려하지 말고 다만 모든 일에 기도와 간구로, 너희 구할 것을 감사함으로 하나님께 아뢰라 그리하면 모든 지각에 뛰어난 하나님의 평강이 그리스도 예수 안에서 너희 마음과 생각을 지키시리라",
    newKoreanTranslationText: "아무것도 염려하지 말고, 모든 일을 오직 기도와 간구로 하고, 여러분이 바라는 것을 감사하는 마음으로 하나님께 아뢰십시오. 그리하면 사람의 헤아림을 뛰어 넘는 하나님의 평화가 여러분의 마음과 생각을 그리스도 예수 안에서 지켜 줄 것입니다.",
    nivText: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus.",
    message: "바울은 염려가 생기지 않는 삶을 약속하지 않습니다. 대신 염려가 기도로 옮겨지는 길을 가르칩니다. 구체적인 간구와 감사로 하나님께 나아갈 때, 이해를 넘어서는 하나님의 평강이 우리의 마음과 생각을 지킵니다.",
    application: "염려 세 가지를 구체적인 기도 제목으로 바꾸어 적고, 이미 받은 은혜 세 가지를 함께 감사하십시오.",
    prayer: "평강의 하나님, 염려를 혼자 붙들지 않고 감사함으로 주님께 맡기게 하옵소서.",
  },
  {
    title: "은혜는 오늘도 충분합니다",
    scripture: "고린도후서 12:9",
    revisedKoreanText: "나에게 이르시기를 내 은혜가 네게 족하도다 이는 내 능력이 약한 데서 온전하여짐이라 하신지라 그러므로 도리어 크게 기뻐함으로 나의 여러 약한 것들에 대하여 자랑하리니 이는 그리스도의 능력이 내게 머물게 하려 함이라",
    newKoreanTranslationText: "그러나 주님께서는 내게 이렇게 말씀하셨습니다. \"내 은혜가 네게 족하다. 내 능력은 약한 데서 완전하게 된다.\" 그러므로 그리스도의 능력이 내게 머무르게 하기 위하여 나는 더욱더 기쁜 마음으로 내 약점들을 자랑하려고 합니다.",
    nivText: "But he said to me, “My grace is sufficient for you, for my power is made perfect in weakness.” Therefore I will boast all the more gladly about my weaknesses, so that Christ’s power may rest on me.",
    message: "주님의 은혜는 약함을 감추는 장식이 아니라 약함 속에서 역사하는 실제 능력입니다. 바울은 약함이 사라져야만 쓰임 받을 수 있다고 생각했지만, 그리스도의 능력은 바로 그 연약한 자리에 머물렀습니다.",
    application: "감추고 싶은 연약함 하나를 하나님께 정직하게 고백하고, 그 자리에서 받을 도움이나 해야 할 순종을 선택하십시오.",
    prayer: "주님, 제 약함을 부끄러워 숨기지 않고 충분한 은혜와 그리스도의 능력을 의지하게 하옵소서.",
  },
  {
    title: "선한 목자의 인도",
    scripture: "시편 23:1-3",
    revisedKoreanText: "여호와는 나의 목자시니 내게 부족함이 없으리로다 그가 나를 푸른 풀밭에 누이시며 쉴 만한 물 가로 인도하시는도다 내 영혼을 소생시키시고 자기 이름을 위하여 의의 길로 인도하시는도다",
    newKoreanTranslationText: "주님은 나의 목자시니, 내게 부족함 없어라. 나를 푸른 풀밭에 누이시며 쉴 만한 물 가로 인도하신다. 나에게 다시 새 힘을 주시고, 당신의 이름을 위하여 바른 길로 나를 인도하신다.",
    nivText: "The Lord is my shepherd, I lack nothing. He makes me lie down in green pastures, he leads me beside quiet waters, he refreshes my soul. He guides me along the right paths for his name’s sake.",
    message: "다윗은 부족함이 전혀 없는 환경이 아니라 목자가 계시기에 부족하지 않은 삶을 노래합니다. 하나님은 우리를 쉬게 하시고 영혼을 회복시키며 자기 이름을 위하여 의로운 길로 인도하십니다. 회복과 인도는 목자의 성품에서 시작됩니다.",
    application: "오늘의 일정 가운데 쉼이 필요한 시간과 바른 길로 돌이켜야 할 선택을 각각 하나씩 정하십시오.",
    prayer: "선한 목자이신 주님, 제 영혼을 회복시키시고 주님의 길로 인도하여 주옵소서.",
  },
  {
    title: "먼저 그의 나라를 구하십시오",
    scripture: "마태복음 6:33",
    revisedKoreanText: "그런즉 너희는 먼저 그의 나라와 그의 의를 구하라 그리하면 이 모든 것을 너희에게 더하시리라",
    newKoreanTranslationText: "너희는 먼저 하나님의 나라와 하나님의 의를 구하여라. 그리하면 이 모든 것을 너희에게 더하여 주실 것이다.",
    nivText: "But seek first his kingdom and his righteousness, and all these things will be given to you as well.",
    message: "예수님은 우리의 필요를 모르시는 분처럼 말씀하지 않으셨습니다. 하늘 아버지께서 필요한 것을 아신다는 믿음 위에서 우선순위를 바로 세우라고 하십니다. 하나님 나라와 의를 먼저 구할 때 필요는 주인이 아니라 맡겨 드릴 대상이 됩니다.",
    application: "오늘의 계획을 살펴보고 하나님 나라의 가치와 이웃의 유익을 먼저 세울 수 있는 한 가지를 앞순위로 옮기십시오.",
    prayer: "아버지, 필요에 끌려가지 않고 주님의 나라와 의를 먼저 구하는 하루가 되게 하옵소서.",
  },
  {
    title: "마음을 지키는 지혜",
    scripture: "잠언 4:23",
    revisedKoreanText: "모든 지킬 만한 것 중에 더욱 네 마음을 지키라 생명의 근원이 이에서 남이니라",
    newKoreanTranslationText: "그 무엇보다도 너는 네 마음을 지켜라. 그 마음이 바로 생명의 근원이기 때문이다.",
    nivText: "Above all else, guard your heart, for everything you do flows from it.",
    message: "성경에서 마음은 감정만이 아니라 생각과 욕망과 선택이 흘러나오는 삶의 중심입니다. 그러므로 마음을 지킨다는 것은 세상을 피하는 일이 아니라 무엇을 받아들이고 무엇을 따를지 하나님 앞에서 분별하는 일입니다.",
    application: "오늘 내 마음을 흐리게 하는 정보나 습관 하나를 줄이고, 그 시간에 말씀 한 단락을 천천히 읽으십시오.",
    prayer: "주님, 제 마음의 문을 지키시고 생명의 근원이 주님의 진리에서 흘러나오게 하옵소서.",
  },
  {
    title: "새롭게 되는 생각",
    scripture: "로마서 12:2",
    revisedKoreanText: "너희는 이 세대를 본받지 말고 오직 마음을 새롭게 함으로 변화를 받아 하나님의 선하시고 기뻐하시고 온전하신 뜻이 무엇인지 분별하도록 하라",
    newKoreanTranslationText: "여러분은 이 시대의 풍조를 본받지 말고, 마음을 새롭게 함으로 변화를 받아서, 하나님의 선하시고 기뻐하시고 완전하신 뜻이 무엇인지를 분별하도록 하십시오.",
    nivText: "Do not conform to the pattern of this world, but be transformed by the renewing of your mind. Then you will be able to test and approve what God’s will is—his good, pleasing and perfect will.",
    message: "복음은 겉모습만 바꾸지 않고 생각의 틀을 새롭게 합니다. 세상의 기준에 무심코 맞추어 살던 사람이 하나님의 선하시고 기뻐하시고 온전하신 뜻을 분별하도록 변화됩니다. 변화는 진리로 생각을 다시 배우는 데서 시작됩니다.",
    application: "최근 반복되는 부정적인 생각 하나를 적고, 그 생각을 바로잡는 성경의 진리를 한 문장으로 곁에 쓰십시오.",
    prayer: "하나님, 말씀으로 제 생각을 새롭게 하셔서 주님의 뜻을 분별하고 기쁘게 행하게 하옵소서.",
  },
  {
    title: "정죄가 아닌 생명의 길",
    scripture: "로마서 8:1-2",
    revisedKoreanText: "그러므로 이제 그리스도 예수 안에 있는 자에게는 결코 정죄함이 없나니 이는 그리스도 예수 안에 있는 생명의 성령의 법이 죄와 사망의 법에서 너를 해방하였음이라",
    newKoreanTranslationText: "그러므로 그리스도 예수 안에 있는 사람들은 정죄를 받지 않습니다. 그것은, 그리스도 예수 안에서 생명을 누리게 하는 성령의 법이 당신을 죄와 죽음의 법에서 해방하여 주었기 때문입니다.",
    nivText: "Therefore, there is now no condemnation for those who are in Christ Jesus, because through Christ Jesus the law of the Spirit who gives life has set you free from the law of sin and death.",
    message: "그리스도 안에 있는 사람의 출발점은 정죄가 아니라 해방입니다. 죄와 죽음의 법이 우리를 붙들었지만 생명의 성령의 법이 그리스도 안에서 자유롭게 합니다. 회개는 정죄로 돌아가는 길이 아니라 은혜 안에서 생명을 선택하는 길입니다.",
    application: "과거의 실패로 자신을 정죄하는 말을 멈추고, 돌이켜야 할 일은 구체적으로 회개한 뒤 오늘의 순종을 시작하십시오.",
    prayer: "예수님, 정죄의 목소리에서 벗어나 성령께서 주시는 자유와 생명 안에서 걷게 하옵소서.",
  },
  {
    title: "수고하고 무거운 짐을 내려놓으라",
    scripture: "마태복음 11:28-30",
    revisedKoreanText: "수고하고 무거운 짐 진 자들아 다 내게로 오라 내가 너희를 쉬게 하리라 나는 마음이 온유하고 겸손하니 나의 멍에를 메고 내게 배우라 그리하면 너희 마음이 쉼을 얻으리니 이는 내 멍에는 쉽고 내 짐은 가벼움이라 하시니라",
    newKoreanTranslationText: "\"수고하며 무거운 짐을 진 사람은 모두 내게로 오너라. 내가 너희를 쉬게 하겠다. 나는 마음이 온유하고 겸손하니, 내 멍에를 메고 나한테 배워라. 그리하면 너희는 마음에 쉼을 얻을 것이다. 내 멍에는 편하고, 내 짐은 가볍다.\"",
    nivText: "“Come to me, all you who are weary and burdened, and I will give you rest. Take my yoke upon you and learn from me, for I am gentle and humble in heart, and you will find rest for your souls. For my yoke is easy and my burden is light.”",
    message: "예수님의 쉼은 책임을 버리는 도피가 아닙니다. 주님의 멍에를 함께 메고 온유하고 겸손한 마음을 배우는 관계의 쉼입니다. 혼자 짐을 지던 사람이 예수님과 함께 걸을 때 영혼은 제자리를 찾습니다.",
    application: "혼자 감당한다고 생각했던 짐 하나를 기도로 맡기고, 필요한 경우 신뢰할 수 있는 사람에게 도움을 요청하십시오.",
    prayer: "온유하신 예수님, 제 무거운 짐을 받아 주시고 주님과 함께 걷는 참된 쉼을 누리게 하옵소서.",
  },
  {
    title: "사랑 안에 거하는 사람",
    scripture: "요한복음 15:9-10",
    revisedKoreanText: "아버지께서 나를 사랑하신 것 같이 나도 너희를 사랑하였으니 나의 사랑 안에 거하라 내가 아버지의 계명을 지켜 그의 사랑 안에 거하는 것 같이 너희도 내 계명을 지키면 내 사랑 안에 거하리라",
    newKoreanTranslationText: "아버지께서 나를 사랑하신 것과 같이, 나도 너희를 사랑하였다. 너희는 내 사랑 안에 머물러 있어라. 너희가 내 계명을 지키면, 내 사랑 안에 머물러 있을 것이다. 그것은 마치 내가 내 아버지의 계명을 지켜서, 그 사랑 안에 머물러 있는 것과 같다.",
    nivText: "“As the Father has loved me, so have I loved you. Now remain in my love. If you keep my commands, you will remain in my love, just as I have kept my Father’s commands and remain in his love.",
    message: "예수님의 사랑은 우리가 성취해서 얻는 보상이 아니라 먼저 주어진 거처입니다. 그 사랑 안에 거한다는 것은 말씀을 따라 살며 사랑의 관계 안에 머무는 것입니다. 순종은 사랑을 얻기 위한 조건이 아니라 받은 사랑에 대한 응답입니다.",
    application: "오늘 예수님의 사랑을 말이나 행동으로 전할 한 사람을 정하고 구체적으로 실천하십시오.",
    prayer: "주님, 먼저 베푸신 사랑 안에 깊이 거하며 기쁜 순종으로 그 사랑을 흘려보내게 하옵소서.",
  },
  {
    title: "용서받은 사람의 용서",
    scripture: "에베소서 4:31-32",
    revisedKoreanText: "너희는 모든 악독과 노함과 분냄과 떠드는 것과 비방하는 것을 모든 악의와 함께 버리고 서로 친절하게 하며 불쌍히 여기며 서로 용서하기를 하나님이 그리스도 안에서 너희를 용서하심과 같이 하라",
    newKoreanTranslationText: "모든 악독과 격정과 분노와 소란과 욕설은 모든 악의와 함께 내버리십시오. 서로 친절히 대하며, 불쌍히 여기며, 하나님께서 그리스도 안에서 여러분을 용서하신 것과 같이, 서로 용서하십시오.",
    nivText: "Get rid of all bitterness, rage and anger, brawling and slander, along with every form of malice. Be kind and compassionate to one another, forgiving each other, just as in Christ God forgave you.",
    message: "복음의 용서는 상처를 가볍게 여기지 않습니다. 하나님이 그리스도 안에서 우리를 용서하신 은혜를 기준으로 미움과 악의를 내려놓게 합니다. 용서는 잘못을 정당화하는 일이 아니라 심판의 자리를 하나님께 맡기고 선을 선택하는 일입니다.",
    application: "마음에 떠오르는 사람을 위해 축복의 기도를 드리십시오. 화해가 안전하고 적절하다면 먼저 건넬 짧은 말을 준비하십시오.",
    prayer: "하나님, 그리스도 안에서 받은 용서를 기억하며 미움에서 자유롭게 하시고 긍휼히 여기게 하옵소서.",
  },
  {
    title: "환난 중에도 자라는 소망",
    scripture: "로마서 5:3-5",
    revisedKoreanText: "다만 이뿐 아니라 우리가 환난 중에도 즐거워하나니 이는 환난은 인내를, 인내는 연단을, 연단은 소망을 이루는 줄 앎이로다 소망이 부끄럽게 하지 아니함은 우리에게 주신 성령으로 말미암아 하나님의 사랑이 우리 마음에 부은 바 됨이니",
    newKoreanTranslationText: "그뿐만 아니라, 우리는 환난을 자랑합니다. 우리가 알기로, 환난은 인내력을 낳고, 인내력은 단련된 인격을 낳고, 단련된 인격은 희망을 낳는 줄을 알고 있기 때문입니다. 이 희망은 우리를 실망시키지 않습니다. 하나님께서 우리에게 주신 성령을 통하여 그의 사랑을 우리 마음 속에 부어 주셨기 때문입니다.",
    nivText: "Not only so, but we also glory in our sufferings, because we know that suffering produces perseverance; perseverance, character; and character, hope. And hope does not put us to shame, because God’s love has been poured out into our hearts through the Holy Spirit, who has been given to us.",
    message: "환난 자체가 자동으로 사람을 성숙하게 하지는 않습니다. 그러나 하나님의 은혜 안에서 환난은 인내를, 인내는 연단을, 연단은 소망을 이루는 과정이 됩니다. 성령께서는 하나님의 사랑을 우리 마음에 부으셔서 소망이 부끄럽지 않게 하십니다.",
    application: "현재의 어려움 속에서 하나님이 훈련하고 계신 성품 한 가지를 찾고, 오늘 인내로 감당할 작은 행동을 정하십시오.",
    prayer: "성령님, 환난 속에서도 하나님의 사랑을 알게 하시고 인내와 연단을 지나 참된 소망에 이르게 하옵소서.",
  },
  {
    title: "지혜를 구하는 믿음",
    scripture: "야고보서 1:5",
    revisedKoreanText: "너희 중에 누구든지 지혜가 부족하거든 모든 사람에게 후히 주시고 꾸짖지 아니하시는 하나님께 구하라 그리하면 주시리라",
    newKoreanTranslationText: "여러분 가운데 누구든지 지혜가 부족하거든, 모든 사람에게 아낌없이 주시고 나무라지 않으시는 하나님께 구하십시오. 그리하면 받을 것입니다.",
    nivText: "If any of you lacks wisdom, you should ask God, who gives generously to all without finding fault, and it will be given to you.",
    message: "하나님은 지혜가 부족한 사람을 꾸짖지 않고 후히 주시는 분입니다. 성경의 지혜는 단순히 많은 정보를 아는 능력이 아니라 현실 속에서 하나님의 뜻에 맞게 판단하고 행동하는 능력입니다.",
    application: "오늘 결정해야 할 문제를 한 문장으로 정리하고, 내 욕심을 내려놓은 뒤 말씀과 공동체의 조언을 통해 지혜를 구하십시오.",
    prayer: "후히 주시는 하나님, 제 판단을 의지하지 않고 오늘 필요한 지혜를 믿음으로 구하게 하옵소서.",
  },
  {
    title: "작은 일에 충성하는 하루",
    scripture: "누가복음 16:10",
    revisedKoreanText: "지극히 작은 것에 충성된 자는 큰 것에도 충성되고 지극히 작은 것에 불의한 자는 큰 것에도 불의하니라",
    newKoreanTranslationText: "아주 작은 일에 충실한 사람은 큰 일에도 충실하고, 아주 작은 일에 불의한 사람은 큰 일에도 불의하다.",
    nivText: "Whoever can be trusted with very little can also be trusted with much, and whoever is dishonest with very little will also be dishonest with much.",
    message: "하나님 나라의 충성은 눈에 띄는 큰일에서 갑자기 생기지 않습니다. 맡겨진 작은 일에서 정직하고 성실하게 반응하는 사람의 삶을 통해 드러납니다. 주님은 결과의 크기보다 누구 앞에서 어떻게 일했는지를 보십니다.",
    application: "미루어 둔 작지만 중요한 일 하나를 선택하여 정직하고 세심하게 마무리하십시오.",
    prayer: "주님, 사람의 시선보다 주님을 의식하며 오늘 맡겨진 작은 일에 충성하게 하옵소서.",
  },
  {
    title: "감사가 여는 시선",
    scripture: "데살로니가전서 5:16-18",
    revisedKoreanText: "항상 기뻐하라 쉬지 말고 기도하라 범사에 감사하라 이것이 그리스도 예수 안에서 너희를 향하신 하나님의 뜻이니라",
    newKoreanTranslationText: "항상 기뻐하십시오. 끊임없이 기도하십시오. 모든 일에 감사하십시오. 이것이 그리스도 예수 안에서 여러분에게 바라시는 하나님의 뜻입니다.",
    nivText: "Rejoice always, pray continually, give thanks in all circumstances; for this is God’s will for you in Christ Jesus.",
    message: "항상 기뻐하고 쉬지 말고 기도하며 범사에 감사하라는 말씀은 고통을 부정하라는 명령이 아닙니다. 모든 상황 속에서도 하나님과의 관계를 놓치지 말라는 초대입니다. 감사는 상황을 미화하지 않고 그 안에서 일하시는 하나님을 바라보게 합니다.",
    application: "오늘 감사할 세 가지를 구체적으로 기록하고 그중 하나를 다른 사람에게 말로 표현하십시오.",
    prayer: "하나님, 형편에 매이지 않고 기도와 감사로 주님을 바라보는 마음을 주옵소서.",
  },
  {
    title: "화평을 이루는 사람",
    scripture: "마태복음 5:9",
    revisedKoreanText: "화평하게 하는 자는 복이 있나니 그들이 하나님의 아들이라 일컬음을 받을 것임이요",
    newKoreanTranslationText: "평화를 이루는 사람은 복이 있다. 하나님이 그들을 자기의 자녀라고 부르실 것이다.",
    nivText: "Blessed are the peacemakers, for they will be called children of God.",
    message: "화평하게 하는 사람은 갈등을 덮어 두는 사람이 아닙니다. 진리와 사랑 안에서 깨어진 관계를 회복하도록 먼저 다가가는 사람입니다. 하나님의 자녀다운 삶은 내가 옳다는 사실을 증명하는 데서 멈추지 않고 공동체의 평화를 세웁니다.",
    application: "불편한 관계 하나를 위해 기도하고, 비난하지 않으면서 사실과 마음을 정직하게 전할 첫 문장을 준비하십시오.",
    prayer: "화평의 하나님, 진리와 사랑으로 관계를 세우며 하나님의 자녀답게 살게 하옵소서.",
  },
  {
    title: "말보다 먼저 듣기",
    scripture: "야고보서 1:19-20",
    revisedKoreanText: "내 사랑하는 형제들아 너희가 알지니 사람마다 듣기는 속히 하고 말하기는 더디 하며 성내기도 더디 하라 사람이 성내는 것이 하나님의 의를 이루지 못함이라",
    newKoreanTranslationText: "사랑하는 형제자매 여러분, 여러분은 이것을 알아두십시오. 누구든지 듣기는 빨리 하고, 말하기는 더디 하고, 노하기도 더디 하십시오. 노하는 사람은 하나님의 의를 이루지 못하기 때문입니다.",
    nivText: "My dear brothers and sisters, take note of this: Everyone should be quick to listen, slow to speak and slow to become angry, because human anger does not produce the righteousness that God desires.",
    message: "성급한 말과 분노는 하나님의 의를 이루지 못합니다. 잘 듣는 태도는 소극적인 침묵이 아니라 상대를 존중하고 내 마음의 반응을 하나님 앞에서 살피는 영적 훈련입니다. 들을 때 우리는 판단보다 이해에 가까워집니다.",
    application: "오늘 한 번의 대화에서 반박할 말을 준비하지 말고 상대의 말을 끝까지 들은 뒤, 이해한 내용을 먼저 확인해 주십시오.",
    prayer: "주님, 듣기는 속히 하고 말하기와 성내기는 더디 하여 관계 속에서 주님의 의를 이루게 하옵소서.",
  },
  {
    title: "성령을 따라 걷는 삶",
    scripture: "갈라디아서 5:16",
    revisedKoreanText: "내가 이르노니 너희는 성령을 따라 행하라 그리하면 육체의 욕심을 이루지 아니하리라",
    newKoreanTranslationText: "내가 또 말합니다. 여러분은 성령께서 인도하여 주시는 대로 살아가십시오. 그러면 육체의 욕망을 채우려 하지 않을 것입니다.",
    nivText: "So I say, walk by the Spirit, and you will not gratify the desires of the flesh.",
    message: "성령을 따라 걷는다는 것은 순간적인 감정에 의존하는 일이 아니라 매일의 선택을 성령께 내어 드리는 삶입니다. 육체의 욕심과 성령의 소원 사이에서 말씀에 순종할 때 성령의 열매가 구체적인 성품으로 자랍니다.",
    application: "오늘 반복되는 유혹이나 습관 하나를 정하고, 그 순간 대신 선택할 성령의 열매 한 가지를 미리 정하십시오.",
    prayer: "성령님, 제 욕심을 따르지 않고 매 순간 주님의 인도에 순종하며 열매 맺게 하옵소서.",
  },
  {
    title: "회개가 여는 회복",
    scripture: "요한일서 1:9",
    revisedKoreanText: "만일 우리가 우리 죄를 자백하면 그는 미쁘시고 의로우사 우리 죄를 사하시며 우리를 모든 불의에서 깨끗하게 하실 것이요",
    newKoreanTranslationText: "우리가 우리 죄를 자백하면, 하나님은 신실하시고 의로우신 분이셔서, 우리 죄를 용서하시고, 모든 불의에서 우리를 깨끗하게 해주실 것입니다.",
    nivText: "If we confess our sins, he is faithful and just and will forgive us our sins and purify us from all unrighteousness.",
    message: "죄를 자백하는 것은 하나님께 새로운 정보를 알려 드리는 일이 아니라 진리 앞에 자신을 세우는 일입니다. 미쁘시고 의로우신 하나님은 그리스도의 은혜로 용서하시고 모든 불의에서 깨끗하게 하십니다. 회개는 숨는 삶에서 빛으로 나오는 길입니다.",
    application: "변명하거나 미루고 있던 잘못을 하나님께 구체적으로 고백하고, 필요한 사과나 바로잡음을 오늘 시작하십시오.",
    prayer: "신실하신 하나님, 제 죄를 숨기지 않고 고백하여 용서와 깨끗하게 하시는 은혜를 누리게 하옵소서.",
  },
  {
    title: "상한 마음 가까이 계시는 하나님",
    scripture: "시편 34:18",
    revisedKoreanText: "여호와는 마음이 상한 자를 가까이 하시고 충심으로 통회하는 자를 구원하시는도다",
    newKoreanTranslationText: "주님은, 마음 상한 사람에게 가까이 계시고, 낙심한 사람을 구원해 주신다.",
    nivText: "The Lord is close to the brokenhearted and saves those who are crushed in spirit.",
    message: "하나님은 상한 마음을 믿음 부족으로 밀어내지 않으십니다. 마음이 부서지고 낙심한 사람에게 가까이 오셔서 구원하십니다. 슬픔을 정직하게 표현하는 것은 믿음의 실패가 아니라 위로하시는 하나님께 마음을 여는 행위입니다.",
    application: "감추어 둔 슬픔을 하나님께 솔직한 문장으로 적어 보고, 혼자 감당하기 어렵다면 믿을 만한 사람에게 나누십시오.",
    prayer: "가까이 계시는 하나님, 상한 마음을 품어 주시고 낙심한 영혼을 구원하고 회복하여 주옵소서.",
  },
  {
    title: "서로의 짐을 지십시오",
    scripture: "갈라디아서 6:2",
    revisedKoreanText: "너희가 짐을 서로 지라 그리하여 그리스도의 법을 성취하라",
    newKoreanTranslationText: "여러분은 서로 남의 짐을 져 주십시오. 그렇게 하면 여러분이 그리스도의 법을 성취하실 것입니다.",
    nivText: "Carry each other’s burdens, and in this way you will fulfill the law of Christ.",
    message: "그리스도의 법은 사랑으로 서로의 짐을 지는 삶에서 성취됩니다. 공동체는 강한 사람만 모인 곳이 아니라 각자의 약함을 나누고 서로 붙드는 자리입니다. 도움을 주는 것과 도움을 받는 것 모두 겸손한 순종입니다.",
    application: "도움이 필요해 보이는 한 사람에게 구체적으로 안부를 묻거나, 내가 감당하기 어려운 짐을 공동체에 정직하게 요청하십시오.",
    prayer: "주님, 서로의 짐을 외면하지 않고 사랑으로 나누어 지는 건강한 공동체를 세우게 하옵소서.",
  },
  {
    title: "선으로 악을 이기십시오",
    scripture: "로마서 12:21",
    revisedKoreanText: "악에게 지지 말고 선으로 악을 이기라",
    newKoreanTranslationText: "악에게 지지 말고, 선으로 악을 이기십시오.",
    nivText: "Do not be overcome by evil, but overcome evil with good.",
    message: "악에 대한 본능적인 반응은 같은 방식으로 되갚는 것입니다. 그러나 복음은 악이 우리의 행동 방식을 결정하지 못하게 합니다. 선으로 악을 이긴다는 것은 무기력한 양보가 아니라 하나님의 न्याय를 신뢰하며 선을 선택하는 적극적인 믿음입니다.",
    application: "부당함을 경험한 자리에서 보복 대신 선택할 수 있는 정직하고 선한 대응 한 가지를 정하십시오.",
    prayer: "의로우신 하나님, 악에 끌려가지 않고 주님의 선을 선택하여 악을 이기게 하옵소서.",
  },
  {
    title: "정의를 행하고 사랑을 기뻐하라",
    scripture: "미가 6:8",
    revisedKoreanText: "사람아 주께서 선한 것이 무엇임을 네게 보이셨나니 여호와께서 네게 구하시는 것은 오직 정의를 행하며 인자를 사랑하며 겸손하게 네 하나님과 함께 행하는 것이 아니냐",
    newKoreanTranslationText: "너 사람아, 무엇이 착한 일인지를 주님께서 이미 말씀하셨다. 주님께서 너에게 요구하시는 것이 무엇인지도 이미 말씀하셨다. 오로지 공의를 실천하며 인자를 사랑하며 겸손히 네 하나님과 함께 행하는 것이 아니냐!",
    nivText: "He has shown you, O mortal, what is good. And what does the Lord require of you? To act justly and to love mercy and to walk humbly with your God.",
    message: "하나님이 원하시는 경건은 예배의 말에만 머물지 않습니다. 정의를 행하고 인애를 사랑하며 겸손히 하나님과 동행하는 삶으로 나타납니다. 믿음은 하나님 앞에서의 태도와 이웃을 대하는 방식이 하나 되는 것입니다.",
    application: "오늘 내가 가진 권한이나 자원을 사용하여 더 공정하게 대하고 돌볼 수 있는 사람을 찾아 행동하십시오.",
    prayer: "하나님, 정의와 사랑과 겸손이 제 일상에서 하나 되어 주님과 동행하게 하옵소서.",
  },
  {
    title: "일용할 양식을 구하는 믿음",
    scripture: "마태복음 6:11",
    revisedKoreanText: "오늘 우리에게 일용할 양식을 주시옵고",
    newKoreanTranslationText: "오늘 우리에게 필요한 양식을 내려 주시고,",
    nivText: "Give us today our daily bread.",
    message: "예수님은 먼 미래의 모든 것을 한꺼번에 쌓아 달라고 가르치지 않고 오늘 필요한 양식을 구하게 하셨습니다. 일용할 양식을 구하는 기도는 공급자이신 하나님을 신뢰하고, 받은 것을 이웃과 나누는 공동체적 기도입니다.",
    application: "오늘 필요한 것을 하나님께 구체적으로 구하고, 내가 가진 것 가운데 다른 사람과 나눌 수 있는 한 가지를 찾으십시오.",
    prayer: "아버지, 오늘 필요한 것을 공급하심을 믿고 욕심을 내려놓으며 받은 은혜를 나누게 하옵소서.",
  },
  {
    title: "일을 주께 하듯 하십시오",
    scripture: "골로새서 3:23-24",
    revisedKoreanText: "무슨 일을 하든지 마음을 다하여 주께 하듯 하고 사람에게 하듯 하지 말라\n이는 기업의 상을 주께 받을 줄 아나니 너희는 주 그리스도를 섬기느니라",
    newKoreanTranslationText: "무슨 일을 하든지 사람에게 하듯이 하지 말고, 주님께 하듯이 진심으로 하십시오.\n여러분은 주님께 유산을 상으로 받는다는 사실을 기억하십시오. 여러분이 섬기는 분은 주 그리스도이십니다.",
    nivText: "Whatever you do, work at it with all your heart, as working for the Lord, not for human masters,\nsince you know that you will receive an inheritance from the Lord as a reward. It is the Lord Christ you are serving.",
    message: "그리스도인은 일의 종류나 사람의 평가만으로 수고의 가치를 정하지 않습니다. 주님께 하듯 마음을 다해 일할 때 평범한 노동도 예배가 됩니다. 우리의 참된 상급과 인정은 주님께로부터 옵니다.",
    application: "오늘 맡은 일 가운데 대충 넘기고 싶은 한 가지를 선택하여 주님께 드리듯 성실하게 수행하십시오.",
    prayer: "주님, 사람에게 보이기 위한 수고가 아니라 주님께 드리는 마음으로 오늘의 일을 감당하게 하옵소서.",
  },
  {
    title: "약한 자를 돌보는 복",
    scripture: "시편 41:1",
    revisedKoreanText: "가난한 자를 보살피는 자에게 복이 있음이여 재앙의 날에 여호와께서 그를 건지시리로다",
    newKoreanTranslationText: "가난하고 힘없는 사람을 돌보는 사람은 복이 있다. 재난이 닥칠 때에 주님께서 그를 구해 주신다.",
    nivText: "Blessed are those who have regard for the weak; the Lord delivers them in times of trouble.",
    message: "하나님은 가난하고 약한 사람을 돌아보는 일을 주변적인 선행으로 여기지 않으십니다. 도움이 필요한 이의 형편을 깊이 헤아리는 태도는 하나님의 긍휼을 닮는 길이며 공동체를 살리는 복이 됩니다.",
    application: "오늘 도움이 필요한 사람 한 명의 형편을 먼저 물어보고, 내가 할 수 있는 실제적인 도움을 한 가지 제공하십시오.",
    prayer: "긍휼의 하나님, 약한 이의 형편을 외면하지 않고 마음과 손을 열어 섬기게 하옵소서.",
  },
  {
    title: "복음을 부끄러워하지 않기",
    scripture: "로마서 1:16",
    revisedKoreanText: "내가 복음을 부끄러워하지 아니하노니 이 복음은 모든 믿는 자에게 구원을 주시는 하나님의 능력이 됨이라 먼저는 유대인에게요 그리고 헬라인에게로다",
    newKoreanTranslationText: "나는 복음을 부끄러워하지 않습니다. 이 복음은 유대 사람을 비롯하여 그리스 사람에게 이르기까지, 모든 믿는 사람을 구원하는 하나님의 능력입니다.",
    nivText: "For I am not ashamed of the gospel, because it is the power of God that brings salvation to everyone who believes: first to the Jew, then to the Gentile.",
    message: "복음은 인간의 지혜를 보완하는 조언이 아니라 믿는 모든 사람을 구원하시는 하나님의 능력입니다. 바울이 복음을 부끄러워하지 않은 이유는 자신의 설명 능력이 아니라 복음 자체의 능력을 신뢰했기 때문입니다.",
    application: "오늘 한 사람을 위해 기도하고, 자연스러운 대화 속에서 내가 받은 복음의 소망을 짧고 정직하게 나눌 기회를 구하십시오.",
    prayer: "하나님, 복음의 능력을 신뢰하며 사랑과 겸손으로 예수 그리스도를 전하게 하옵소서.",
  },
  {
    title: "땅끝까지 이르는 증인",
    scripture: "사도행전 1:8",
    revisedKoreanText: "오직 성령이 너희에게 임하시면 너희가 권능을 받고 예루살렘과 온 유대와 사마리아와 땅 끝까지 이르러 내 증인이 되리라 하시니라",
    newKoreanTranslationText: "그러나 성령이 너희에게 내리시면, 너희는 능력을 받고, 예루살렘과 온 유대와 사마리아에서, 그리고 마침내 땅 끝에까지 이르러 내 증인이 될 것이다.\"",
    nivText: "But you will receive power when the Holy Spirit comes on you; and you will be my witnesses in Jerusalem, and in all Judea and Samaria, and to the ends of the earth.”",
    message: "예수님의 증인은 자신의 열심만으로 만들어지지 않습니다. 성령이 임하실 때 권능을 받고, 가까운 자리에서 시작하여 경계를 넘어 복음을 전합니다. 선교는 특별한 몇 사람의 일이 아니라 성령 받은 공동체의 존재 방식입니다.",
    application: "내가 익숙하게 머무는 경계를 하나 생각하고, 다른 문화나 배경의 사람을 이해하고 섬길 작은 행동을 시작하십시오.",
    prayer: "성령님, 권능을 주셔서 가까운 곳과 먼 곳에서 예수님의 증인으로 살아가게 하옵소서.",
  },
  {
    title: "끝까지 이루시는 하나님",
    scripture: "빌립보서 1:6",
    revisedKoreanText: "너희 안에서 착한 일을 시작하신 이가 그리스도 예수의 날까지 이루실 줄을 우리는 확신하노라",
    newKoreanTranslationText: "선한 일을 여러분 가운데서 시작하신 분께서 그리스도 예수의 날까지 그 일을 완성하시리라고, 나는 확신합니다.",
    nivText: "being confident of this, that he who began a good work in you will carry it on to completion until the day of Christ Jesus.",
    message: "우리 안에서 선한 일을 시작하신 분은 하나님이십니다. 성장은 우리의 노력만으로 완성되는 프로젝트가 아니라 하나님이 그리스도의 날까지 이루어 가시는 은혜의 역사입니다. 이 확신은 게으름이 아니라 낙심하지 않고 다시 순종할 근거가 됩니다.",
    application: "변화가 더디다고 포기하려던 영역을 돌아보고, 하나님이 이미 이루신 작은 변화를 감사하며 다음 순종을 시작하십시오.",
    prayer: "신실하신 하나님, 시작하신 선한 일을 끝까지 이루실 것을 믿고 낙심하지 않게 하옵소서.",
  },
  {
    title: "새 일을 행하시는 주님",
    scripture: "이사야 43:18-19",
    revisedKoreanText: "너희는 이전 일을 기억하지 말며 옛날 일을 생각하지 말라 보라 내가 새 일을 행하리니 이제 나타낼 것이라 너희가 그것을 알지 못하겠느냐 반드시 내가 광야에 길을 사막에 강을 내리니",
    newKoreanTranslationText: "너희는 지나간 일을 기억하려고 하지 말며, 옛일을 생각하지 말아라. 내가 이제 새 일을 하려고 한다. 이 일이 이미 드러나고 있는데, 너희가 그것을 알지 못하겠느냐? 내가 광야에 길을 내겠으며, 사막에 강을 내겠다.",
    nivText: "“Forget the former things; do not dwell on the past. See, I am doing a new thing! Now it springs up; do you not perceive it? I am making a way in the wilderness and streams in the wasteland.",
    message: "하나님은 과거의 구원 역사를 잊으라고 하지 않으시지만, 과거의 방식에 하나님을 가두지 말라고 하십니다. 광야에 길을 내고 사막에 강을 내시는 새 일은 절망 속에서도 이미 시작됩니다. 믿음은 하나님이 여시는 길을 알아보는 눈입니다.",
    application: "과거의 실패나 성공에 매여 있는 생각을 내려놓고, 지금 하나님이 새롭게 열고 계신 가능성 한 가지를 살펴보십시오.",
    prayer: "새 일을 행하시는 하나님, 과거에 갇히지 않고 주님이 내시는 길을 보고 믿음으로 따라가게 하옵소서.",
  }
];

function kstParts(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(now);
  const value = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? "";
  return { date: `${value("year")}-${value("month")}-${value("day")}`, hour: Number(value("hour")), minute: Number(value("minute")) };
}

export function getPublishDateKst(now = new Date()) {
  const current = kstParts(now);
  if (current.hour > DAILY_WORD_HOUR_KST || (current.hour === DAILY_WORD_HOUR_KST && current.minute >= DAILY_WORD_MINUTE_KST)) {
    return current.date;
  }
  const prior = new Date(`${current.date}T00:00:00+09:00`);
  prior.setUTCDate(prior.getUTCDate() - 1);
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit" }).format(prior);
}

export function getDailyWordSeed(publishedOn: string) {
  const dayNumber = Math.floor(Date.parse(`${publishedOn}T00:00:00Z`) / 86_400_000);
  return seeds[((dayNumber % seeds.length) + seeds.length) % seeds.length];
}

const passages = new Map(seeds.map((seed) => [seed.scripture, seed]));

type PublishedWord = {
  source: string;
  scripture: string;
  revisedKoreanText: string | null;
  newKoreanTranslationText: string | null;
  nivText: string | null;
};

export function completeAutomaticPassage<T extends PublishedWord>(word: T): T {
  if (word.source !== "automatic") return word;
  const passage = passages.get(word.scripture);
  if (!passage) return word;

  return {
    ...word,
    revisedKoreanText: word.revisedKoreanText?.trim() ? word.revisedKoreanText : passage.revisedKoreanText,
    newKoreanTranslationText: word.newKoreanTranslationText?.trim() ? word.newKoreanTranslationText : passage.newKoreanTranslationText,
    nivText: word.nivText?.trim() ? word.nivText : passage.nivText,
  };
}
