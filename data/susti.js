const personalityTypes = [
  {
    id: "usds",
    name: "至诚笃学者",
    code: "USDS",
    image: "/img/1.jpg",
    accent: "#9A76D6",
    surface: "#F2EAFE",
    quote: "计划感，是你在校园里最稳定的安全感。",
    description: "你像图书馆里的长期主义选手，不吵不闹，却总能把目标一点点落到现实。别人以为你只是认真，其实你是在默默经营自己的升级路线。",
    keywords: ["稳节奏", "会规划", "长期主义"],
    habits: [
      "会把课程、任务和目标拆成可执行的小清单。",
      "做事不爱声张，但完成度往往很高。",
      "面对忙碌时，比起情绪波动，你更相信秩序感。"
    ]
  },
  {
    id: "fctm",
    name: "食品院美食家",
    code: "FCTM",
    image: "/img/2.jpg",
    accent: "#C98560",
    surface: "#FBEDE4",
    quote: "你对幸福的判断，很大一部分来自今天吃得好不好。",
    description: "你对校园生活的热爱，总是和味觉一起出现。面包香、甜品脑袋、限定小吃和隐藏窗口，都会被你变成日常里的快乐坐标。",
    keywords: ["面包脑袋", "精致取悦", "味觉雷达"],
    habits: [
      "会因为一口新鲜出炉的面包心情变好。",
      "对甜品、轻食和治愈系食物有天然好感。",
      "你不是单纯爱吃，而是很会把生活过得有滋味。"
    ]
  },
  {
    id: "stmc",
    name: "科大音乐系",
    code: "STMC",
    image: "/img/3.jpg",
    accent: "#B85E30",
    surface: "#F9E8DE",
    quote: "耳机一戴，世界就自动切换成你的频道。",
    description: "你是会给生活配 BGM 的人。散步、赶路、发呆、熬夜，你都需要一份能接住情绪的歌单，音乐不是背景，而是你的校园隐形结界。",
    keywords: ["歌单日记", "情绪共振", "浪漫滤镜"],
    habits: [
      "不同场景对应不同歌单，情绪非常有配乐感。",
      "会被 live、吉他声和某句歌词精准击中。",
      "你擅长把普通日常，过成有旋律的电影片段。"
    ]
  },
  {
    id: "artist",
    name: "设艺创作家",
    code: "ARTIST",
    image: "/img/4.jpg",
    accent: "#2E9AE3",
    surface: "#E6F4FE",
    quote: "你不太接受“差不多”，审美和表达都想留下痕迹。",
    description: "你对颜色、排版、构图、气质有自己的判断。无论是海报、作品、PPT 还是日常穿搭，你都希望它们不仅能用，还要够好看、够有态度。",
    keywords: ["审美在线", "表达欲", "细节控"],
    habits: [
      "会主动在视觉和氛围上做加法。",
      "比起复制模板，你更喜欢做出自己的版本。",
      "你擅长把灵感和手感，变成可见的作品。"
    ]
  },
  {
    id: "runner",
    name: "至诚追风者",
    code: "RUNNER",
    image: "/img/5.jpg",
    accent: "#87C0A0",
    surface: "#E9F7EE",
    quote: "压力一大，你的第一反应往往不是停下，而是跑起来。",
    description: "你习惯用运动把身体和情绪重新校准。操场、体育馆、清晨和晚风，都是你的能量补给站，行动起来比空想更让你安心。",
    keywords: ["行动回血", "自我拉满", "耐力派"],
    habits: [
      "遇到焦虑时，动一动比躺着更能恢复状态。",
      "你会在规律和汗水里找到掌控感。",
      "别人看到的是自律，你感受到的是自由。"
    ]
  },
  {
    id: "catKeeper",
    name: "科大投喂官",
    code: "CAT KEEPER",
    image: "/img/6.jpg",
    accent: "#F59CB0",
    surface: "#FDEAF0",
    quote: "校猫认不认人不好说，但你一定认得它们。",
    description: "你对校园里的小生命有天然的温柔。看见猫猫狗狗会放慢脚步，包里可能常备零食，心软不是弱点，而是你最珍贵的可爱之处。",
    keywords: ["心软星人", "温柔感", "校园守护"],
    habits: [
      "会记住哪只小猫今天出现过，状态怎么样。",
      "不是爱热闹型，却很容易和动物建立默契。",
      "你让校园里的角落，多了一点柔软的光。"
    ]
  },
  {
    id: "doer",
    name: "至博先锋者",
    code: "DOER",
    image: "/img/7.jpg",
    accent: "#FF9A67",
    surface: "#FFF0E8",
    quote: "你最擅长的，不是想很多，而是先把第一步迈出去。",
    description: "竞赛、志愿、组织、活动、招新，只要有机会你就愿意往前站一点。你是典型的行动派，很多事情因为你先动起来，才真正开始变得有可能。",
    keywords: ["先冲再说", "执行力", "带头感"],
    habits: [
      "面对新机会时，你的默认状态是试试看。",
      "你不怕麻烦，反而会在实战里越做越兴奋。",
      "很多人还在犹豫时，你已经把报名表交了。"
    ]
  },
  {
    id: "sustRover",
    name: "科大漫游者",
    code: "SUST-R",
    image: "/img/8.jpg",
    accent: "#F5C88C",
    surface: "#FFF3E1",
    quote: "你和校园的关系，不是打卡，而是慢慢相处。",
    description: "你擅长在校园里找到自己的节奏。湖边长椅、傍晚小路、安静角落、偶遇的猫和风景，都会被你收藏成生活的松弛感证据。",
    keywords: ["散步哲学", "观察力", "慢热治愈"],
    habits: [
      "喜欢一边走一边想事情，越逛越有灵感。",
      "你不一定爱热闹，但很会享受在场的感觉。",
      "比起赶路，你更懂怎么和校园好好相处。"
    ]
  },
  {
    id: "techPioneer",
    name: "科创领航者",
    code: "TECH PIONEER",
    image: "/img/9.png",
    accent: "#F2A56C",
    surface: "#FFF1E7",
    quote: "你看到的不只是问题，还有怎么把它做出来。",
    description: "你对技术、新点子和系统性解决方案有天然兴趣。项目、代码、竞赛、原型、灵感验证，对你来说不是负担，而是一种很上头的创造游戏。",
    keywords: ["点子落地", "技术脑", "创新驱动"],
    habits: [
      "遇到问题时，先想有没有更聪明的解法。",
      "你会被新工具、新技术和新玩法迅速点燃。",
      "你不是只会想象的人，更是愿意把想法做出来的人。"
    ]
  },
  {
    id: "sleeper",
    name: "嗜睡者",
    code: "SLEEPER",
    image: "/img/10.jpg",
    accent: "#FF7350",
    surface: "#FFEDE8",
    quote: "别催，你只是需要比别人更多一点回血时间。",
    description: "你的人生哲学里，补觉不是偷懒，是系统维护。能量不够就先回到宿舍恢复电量，外界再热闹，也没有被窝更懂你现在需要什么。",
    keywords: ["回血优先", "宿舍结界", "续航型选手"],
    habits: [
      "对睡眠质量和补觉时机有自己的执念。",
      "熬过夜的第二天，你会把所有雄心壮志暂时交给枕头。",
      "你不是不努力，只是很懂身体什么时候该先被照顾。"
    ]
  },
  {
    id: "shopper",
    name: "购物达人",
    code: "SHOPPER",
    image: "/img/11.jpg",
    accent: "#FFAA86",
    surface: "#FFF0EA",
    quote: "你的快乐，常常从“已发货”四个字开始。",
    description: "你有独特的消费雷达，懂比价、会凑单、能搜到好物，也很会享受付款后的那种期待感。你的购物不是冲动，而是一种生活方式策展。",
    keywords: ["好物雷达", "凑单高手", "快乐收货"],
    habits: [
      "你对优惠节点、快递动态和新品上架非常敏感。",
      "买东西时既看性价比，也看审美和心情价值。",
      "快递服务中心对你来说，像另一个精神驿站。"
    ]
  },
  {
    id: "foodie",
    name: "科大美食家",
    code: "FOODIE",
    image: "/img/12.jpg",
    accent: "#44D44C",
    surface: "#E9FAEA",
    quote: "一所学校的温度，很大程度取决于它有没有你愿意反复去吃的那一口。",
    description: "你对校园味道有很强的记忆力。食堂窗口、奶茶、炸鸡、夜宵和隐藏菜单，都是你认识校园的一种方式，吃得满足时，世界就会顺眼很多。",
    keywords: ["窗口鉴定", "味觉地图", "幸福摄入"],
    habits: [
      "你会认真评价每一家常去的窗口和值不值得二刷。",
      "身边人问吃什么时，你往往就是参考答案。",
      "你的校园记忆，通常带着热气、香味和烟火气。"
    ]
  },
  {
    id: "socialR",
    name: "人文社交者",
    code: "SOCIAL-R",
    image: "/img/13.jpg",
    accent: "#F28B51",
    surface: "#FFF1E6",
    quote: "你擅长的，不只是认识很多人，而是让别人和你相处时很舒服。",
    description: "你是典型的人群连接器，能破冰、会聊天、懂氛围。很多场合只要你在，空气就不会太尴尬，关系也更容易从陌生走向自然。",
    keywords: ["会来事", "破冰王", "氛围担当"],
    habits: [
      "你对人和情绪的变化很敏感，知道怎么接住别人。",
      "比起独自完成，你更享受一起完成的过程。",
      "你让很多普通相遇，变成了有温度的关系。"
    ]
  },
  {
    id: "easyS",
    name: "佛系随缘者",
    code: "EASY-S",
    image: "/img/14.jpg",
    accent: "#73AF47",
    surface: "#EEF8E8",
    quote: "你不是什么都不在意，只是没必要的事，真的懒得内耗。",
    description: "你天生带点松弛感，不盲目争抢，也不轻易被外界节奏推着跑。你擅长让自己待在舒服的区间里，很多时候，这反而是一种稀缺的稳定力量。",
    keywords: ["不内耗", "松弛感", "顺势而为"],
    habits: [
      "不轻易和别人比快慢，更关注自己舒服不舒服。",
      "面对选择时，你常常先看值不值得费神。",
      "你不是摆烂，而是有一种天然的轻盈感。"
    ]
  },
  {
    id: "hiddenScholar",
    name: "学霸隐藏款",
    code: "HIDDEN SCHOLAR",
    image: "/img/15.jpg",
    accent: "#44D44C",
    surface: "#EBFAEA",
    quote: "平时看着低调，关键时刻你总会悄悄拿出真本事。",
    description: "你不是那种天天把努力挂在脸上的人，但一到考试、项目、作品或竞赛节点，就会稳定输出高质量成果。你擅长蓄力，出手时往往很准。",
    keywords: ["低调高能", "关键爆发", "实力型"],
    habits: [
      "很多时候你不说，但并不代表你没在准备。",
      "你习惯把能力藏在结果里，而不是口头表达里。",
      "别人后知后觉地发现：原来你一直都很能打。"
    ]
  }
];

const questionList = [
  {
    id: 1,
    scene: "空档时间",
    title: "突然空出两小时，你会？",
    tip: "选第一反应。",
    options: [
      {
        title: "去自习",
        desc: "先把事做完。",
        scores: { usds: 3, hiddenScholar: 2, techPioneer: 1 }
      },
      {
        title: "戴耳机散步",
        desc: "边走边放空。",
        scores: { stmc: 3, sustRover: 2, easyS: 1 }
      },
      {
        title: "去运动",
        desc: "流汗回血。",
        scores: { runner: 3, doer: 1, easyS: 1 }
      },
      {
        title: "约饭逛逛",
        desc: "补点快乐。",
        scores: { foodie: 2, shopper: 2, socialR: 1 }
      }
    ]
  },
  {
    id: 2,
    scene: "吃饭时刻",
    title: "今天吃什么？",
    tip: "按平时习惯选。",
    options: [
      {
        title: "试新窗口",
        desc: "看看值不值二刷。",
        scores: { foodie: 3, shopper: 1, sustRover: 1 }
      },
      {
        title: "买面包甜品",
        desc: "香香软软就行。",
        scores: { fctm: 3, foodie: 1, stmc: 1 }
      },
      {
        title: "随便都行",
        desc: "别让我纠结。",
        scores: { easyS: 3, sleeper: 1, sustRover: 1 }
      },
      {
        title: "找饭搭子",
        desc: "边吃边聊最好。",
        scores: { socialR: 3, doer: 1, foodie: 1 }
      }
    ]
  },
  {
    id: 3,
    scene: "活动招新",
    title: "看到招新，你会先看？",
    tip: "哪点最吸引你？",
    options: [
      {
        title: "能不能冲",
        desc: "有事做才带劲。",
        scores: { doer: 3, socialR: 1, runner: 1 }
      },
      {
        title: "够不够好看",
        desc: "审美先过关。",
        scores: { artist: 3, stmc: 1, shopper: 1 }
      },
      {
        title: "有没有技术",
        desc: "硬核才想去。",
        scores: { techPioneer: 3, hiddenScholar: 1, usds: 1 }
      },
      {
        title: "先观察",
        desc: "氛围合适再说。",
        scores: { sustRover: 2, easyS: 2, catKeeper: 1 }
      }
    ]
  },
  {
    id: 4,
    scene: "宿舍深夜",
    title: "晚上十一点后，你在干嘛？",
    tip: "选真实状态。",
    options: [
      {
        title: "继续学习",
        desc: "顺便安排明天。",
        scores: { usds: 3, hiddenScholar: 2 }
      },
      {
        title: "刷购物车",
        desc: "看看快递和好物。",
        scores: { shopper: 3, artist: 1, foodie: 1 }
      },
      {
        title: "准备睡觉",
        desc: "先回血再说。",
        scores: { sleeper: 3, easyS: 1 }
      },
      {
        title: "和室友聊天",
        desc: "气氛不能冷。",
        scores: { socialR: 2, stmc: 1, doer: 1 }
      }
    ]
  },
  {
    id: 5,
    scene: "偶遇校猫",
    title: "路上遇到校园小动物，你会？",
    tip: "选最常见反应。",
    options: [
      {
        title: "停下投喂",
        desc: "忍不住靠近。",
        scores: { catKeeper: 3, easyS: 1, socialR: 1 }
      },
      {
        title: "拍照分享",
        desc: "可爱要扩散。",
        scores: { socialR: 2, sustRover: 1, catKeeper: 2 }
      },
      {
        title: "远远看看",
        desc: "喜欢但不打扰。",
        scores: { hiddenScholar: 1, sustRover: 2, easyS: 1 }
      },
      {
        title: "查照顾群",
        desc: "想做点实际的。",
        scores: { catKeeper: 2, doer: 2, techPioneer: 1 }
      }
    ]
  },
  {
    id: 6,
    scene: "课堂展示",
    title: "小组展示，你想负责？",
    tip: "选你最顺手的。",
    options: [
      {
        title: "搭框架",
        desc: "先把逻辑理清。",
        scores: { usds: 2, hiddenScholar: 2, techPioneer: 1 }
      },
      {
        title: "做排版",
        desc: "页面必须好看。",
        scores: { artist: 3, stmc: 1 }
      },
      {
        title: "上台讲",
        desc: "现场不能冷。",
        scores: { socialR: 2, doer: 2, stmc: 1 }
      },
      {
        title: "做点新东西",
        desc: "普通版没意思。",
        scores: { techPioneer: 3, artist: 1, hiddenScholar: 1 }
      }
    ]
  },
  {
    id: 7,
    scene: "到账提醒",
    title: "钱到账了，第一反应是？",
    tip: "别装，选真实的。",
    options: [
      {
        title: "先做预算",
        desc: "心里要有数。",
        scores: { usds: 3, hiddenScholar: 1 }
      },
      {
        title: "吃顿好的",
        desc: "先奖励自己。",
        scores: { foodie: 2, fctm: 2, socialR: 1 }
      },
      {
        title: "打开收藏夹",
        desc: "可以下单了。",
        scores: { shopper: 3, artist: 1, foodie: 1 }
      },
      {
        title: "先放着",
        desc: "想到再说。",
        scores: { easyS: 3, sleeper: 1, sustRover: 1 }
      }
    ]
  },
  {
    id: 8,
    scene: "周末状态",
    title: "周末没 ddl，你会？",
    tip: "选最舒服的安排。",
    options: [
      {
        title: "早起运动",
        desc: "先把状态打开。",
        scores: { runner: 3, doer: 1 }
      },
      {
        title: "校园漫游",
        desc: "走走看看。",
        scores: { sustRover: 2, stmc: 2, catKeeper: 1, easyS: 1 }
      },
      {
        title: "逛店取快递",
        desc: "搜罗快乐。",
        scores: { shopper: 2, foodie: 1, fctm: 1, socialR: 1 }
      },
      {
        title: "补觉",
        desc: "谁也别叫我。",
        scores: { sleeper: 3, easyS: 1 }
      }
    ]
  },
  {
    id: 9,
    scene: "群消息弹出",
    title: "群里发招募，你会？",
    tip: "选真实动作。",
    options: [
      {
        title: "直接报名",
        desc: "先冲再说。",
        scores: { doer: 3, runner: 1, socialR: 1 }
      },
      {
        title: "看技术含量",
        desc: "有意思才去。",
        scores: { techPioneer: 3, hiddenScholar: 1, usds: 1 }
      },
      {
        title: "拉朋友一起",
        desc: "组队更有劲。",
        scores: { socialR: 2, doer: 1, foodie: 1 }
      },
      {
        title: "先观望",
        desc: "不急着出手。",
        scores: { hiddenScholar: 3, easyS: 1, usds: 1 }
      }
    ]
  },
  {
    id: 10,
    scene: "手机收藏夹",
    title: "你手机里收藏最多的是？",
    tip: "选高频内容。",
    options: [
      {
        title: "歌单和 live",
        desc: "靠音乐续命。",
        scores: { stmc: 3, sustRover: 1 }
      },
      {
        title: "吃饭清单",
        desc: "探店要做功课。",
        scores: { foodie: 2, fctm: 2, shopper: 1 }
      },
      {
        title: "好物种草",
        desc: "迟早会买。",
        scores: { shopper: 2, artist: 1, socialR: 1 }
      },
      {
        title: "学习资料",
        desc: "总会用得上。",
        scores: { usds: 2, hiddenScholar: 2, techPioneer: 1 }
      }
    ]
  },
  {
    id: 11,
    scene: "带人逛校",
    title: "朋友来学校，你带 TA 去？",
    tip: "选最想分享的。",
    options: [
      {
        title: "校园角落",
        desc: "慢慢逛最好。",
        scores: { sustRover: 2, catKeeper: 1, easyS: 1 }
      },
      {
        title: "食堂窗口",
        desc: "好吃的必须安排。",
        scores: { foodie: 2, fctm: 2, socialR: 1 }
      },
      {
        title: "出片地点",
        desc: "氛围感要有。",
        scores: { artist: 2, shopper: 1, stmc: 1 }
      },
      {
        title: "热闹现场",
        desc: "有参与感才好玩。",
        scores: { runner: 2, doer: 2, socialR: 1 }
      }
    ]
  },
  {
    id: 12,
    scene: "他人评价",
    title: "别人最常怎么评价你？",
    tip: "选最像的一句。",
    options: [
      {
        title: "你挺稳的",
        desc: "关键时刻很靠谱。",
        scores: { usds: 2, hiddenScholar: 2, techPioneer: 1 }
      },
      {
        title: "你很会生活",
        desc: "总能发现好东西。",
        scores: { sustRover: 2, foodie: 1, shopper: 1, fctm: 1 }
      },
      {
        title: "你很会聊天",
        desc: "在场就不冷。",
        scores: { socialR: 3, stmc: 1, doer: 1 }
      },
      {
        title: "你挺佛的",
        desc: "但心里有数。",
        scores: { easyS: 2, hiddenScholar: 1, techPioneer: 1, catKeeper: 1 }
      }
    ]
  }
];

function scoreResult(answerIndexes = []) {
  const scoreMap = personalityTypes.reduce((map, item) => {
    map[item.id] = 0;
    return map;
  }, {});

  const sceneEchoes = [];

  questionList.forEach((question, questionIndex) => {
    const optionIndex = answerIndexes[questionIndex];
    const option = question.options[optionIndex];

    if (!option) {
      return;
    }

    Object.keys(option.scores).forEach((typeId) => {
      scoreMap[typeId] += option.scores[typeId];
    });
  });

  const ranking = personalityTypes
    .map((type) => ({
      ...type,
      score: scoreMap[type.id]
    }))
    .sort((left, right) => right.score - left.score);

  const mainType = ranking[0];

  questionList.forEach((question, questionIndex) => {
    const optionIndex = answerIndexes[questionIndex];
    const option = question.options[optionIndex];

    if (!option || !option.scores[mainType.id]) {
      return;
    }

    sceneEchoes.push(`${question.scene}：${option.title}`);
  });

  const totalQuestions = questionList.length;
  const totalPossible = totalQuestions * 3;
  const matchPercent = Math.max(
    66,
    Math.min(97, Math.round(58 + (mainType.score / totalPossible) * 39))
  );

  const topMatches = ranking.slice(1, 3).map((type, index) => {
    const relativePercent = Math.round(
      (type.score / Math.max(mainType.score, 1)) * 100
    );

    return {
      id: type.id,
      name: type.name,
      code: type.code,
      accent: type.accent,
      percent: Math.max(
        52,
        Math.min(matchPercent - 4 - index * 3, relativePercent)
      )
    };
  });

  return {
    ...mainType,
    hitCount: sceneEchoes.length,
    totalQuestions,
    matchPercent,
    topMatches,
    sceneEchoes: sceneEchoes.slice(0, 4),
    answerCount: answerIndexes.filter((item) => typeof item === "number").length
  };
}

module.exports = {
  personalityTypes,
  questionList,
  scoreResult
};
