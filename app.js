App({
  onLaunch() {
    // 初始化全局数据
    this.globalData = {
      userInfo: null,
      answers: [],
      questionList: [],
      resultData: null
    };
    this.loadQuestions();
    // 加载你提供的10种人格类型（对应1.png~10.png）
    this.loadPersonalityTypes();
  },

  // 加载12道校园场景题目（不变，仅适配SUSTI）
  loadQuestions() {
    this.globalData.questionList = [
      {
        id: 1,
        title: "早八课你通常的状态是？",
        options: [
          { text: "精神抖擞提前到", score: 3 },
          { text: "卡点冲进勉强听", score: 2 },
          { text: "睡到迟到逃网课", score: 1 }
        ]
      },
      {
        id: 2,
        title: "社团活动中你更倾向于？",
        options: [
          { text: "组织策划统筹全局", score: 3 },
          { text: "活跃气氛带动互动", score: 2 },
          { text: "默默帮忙幕后支持", score: 1 }
        ]
      },
      {
        id: 3,
        title: "面对ddl你的习惯是？",
        options: [
          { text: "提前一周完成不拖延", score: 3 },
          { text: "提前一晚熬夜赶工", score: 2 },
          { text: "卡点最后一秒提交", score: 1 }
        ]
      },
      {
        id: 4,
        title: "食堂干饭你会？",
        options: [
          { text: "精准踩点抢热门窗口", score: 3 },
          { text: "随机选一个随缘吃", score: 2 },
          { text: "随便凑活打包回寝", score: 1 }
        ]
      },
      {
        id: 5,
        title: "小组作业你扮演的角色？",
        options: [
          { text: "主导分工推进进度", score: 3 },
          { text: "创意输出头脑风暴", score: 2 },
          { text: "执行细节查漏补缺", score: 1 }
        ]
      },
      {
        id: 6,
        title: "周末空闲时间你会？",
        options: [
          { text: "泡图书馆学习考证", score: 3 },
          { text: "约朋友逛街探店", score: 2 },
          { text: "宅宿舍躺平追剧", score: 1 }
        ]
      },
      {
        id: 7,
        title: "遇到陌生社交场景你会？",
        options: [
          { text: "主动搭话快速融入", score: 3 },
          { text: "等待别人主动搭话", score: 2 },
          { text: "躲角落玩手机社恐", score: 1 }
        ]
      },
      {
        id: 8,
        title: "期末复习你的方式是？",
        options: [
          { text: "整理笔记系统复盘", score: 3 },
          { text: "刷真题抓重点", score: 2 },
          { text: "临时抱佛脚背考点", score: 1 }
        ]
      },
      {
        id: 9,
        title: "校园活动你会主动报名吗？",
        options: [
          { text: "积极报名冲前排", score: 3 },
          { text: "看兴趣选择性参加", score: 2 },
          { text: "能躲则躲拒绝参加", score: 1 }
        ]
      },
      {
        id: 10,
        title: "宿舍关系中你更像？",
        options: [
          { text: "暖心老好人照顾大家", score: 3 },
          { text: "活跃气氛开心果", score: 2 },
          { text: "安静独处互不打扰", score: 1 }
        ]
      },
      {
        id: 11,
        title: "校园宠物/流浪猫你会？",
        options: [
          { text: "主动投喂常去探望", score: 3 },
          { text: "路过喂一次看心情", score: 2 },
          { text: "绕道走怕打扰", score: 1 }
        ]
      },
      {
        id: 12,
        title: "期末成绩出来后你的反应？",
        options: [
          { text: "高分狂喜继续努力", score: 3 },
          { text: "合格就谢天谢地", score: 2 },
          { text: "挂科重修无所谓", score: 1 }
        ]
      }
    ];
  },

  // 加载你提供的10种人格类型（对应1.png~10.png，按你命名顺序）
  loadPersonalityTypes() {
    this.globalData.personalityTypes = [
      // 1.png
      {
        id: 1,
        name: "金币规划师",
        code: "RMBR",
        desc: "你是校园里的理财小能手！生活费规划井井有条，兼职、奖学金、省钱技巧样样精通，每一分钱都花在刀刃上，妥妥的校园财富管理大师～",
        img: "/pages/img/1.png",
        rare: "精英级"
      },
      // 2.png
      {
        id: 2,
        name: "时间调度大师",
        code: "24/7",
        desc: "你是校园里的时间管理王者！课表、社团、学习、娱乐无缝衔接，日程表排得满满当当，永远不迟到、不拖延，把24小时活出48小时的效率～",
        img: "/pages/img/2.png",
        rare: "高效级"
      },
      // 3.png
      {
        id: 3,
        name: "汇报仙人",
        code: "PRER",
        desc: "你是校园里的PPT大神！汇报、答辩、展示信手拈来，逻辑清晰、表达流畅，不管是课堂展示还是社团汇报，都能轻松hold住全场，是老师眼中的得力干将～",
        img: "/pages/img/3.png",
        rare: "学霸级"
      },
      // 4.png
      {
        id: 4,
        name: "选课战略家",
        code: "ALL-IN",
        desc: "你是校园里的选课大神！培养方案烂熟于心，选课策略精准狠，热门课、水课、高分课门儿清，每学期都能选到最适合自己的课，绩点稳稳拿捏～",
        img: "/pages/img/4.png",
        rare: "策略级"
      },
      // 5.png
      {
        id: 5,
        name: "学生工作全能手",
        code: "WORK",
        desc: "你是校园里的学生干部天花板！学生会、社团、班级工作样样精通，写材料、办活动、搞协调无所不能，是老师和同学都信赖的全能型人才～",
        img: "/pages/img/5.png",
        rare: "骨干级"
      },
      // 6.png
      {
        id: 6,
        name: "动物守护者",
        code: "PET",
        desc: "你是校园里的毛孩子天使！流浪猫、校园汪星人都是你的好朋友，投喂、照顾、陪伴从不缺席，用温柔守护校园里的每一个小生命～",
        img: "/pages/img/6.png",
        rare: "治愈级"
      },
      // 7.png
      {
        id: 7,
        name: "运动健身达人",
        code: "SPORT",
        desc: "你是校园里的运动健将！操场、健身房、体育馆都是你的主场，跑步、健身、球类运动样样在行，用汗水挥洒青春，是校园里的活力担当～",
        img: "/pages/img/7.png",
        rare: "活力级"
      },
      // 8.png
      {
        id: 8,
        name: "活跃气氛组",
        code: "HAHA",
        desc: "你是校园里的快乐源泉！不管是班级聚会、社团活动还是宿舍日常，你都是全场的气氛担当，用幽默和热情点亮每一个瞬间，是大家的开心果～",
        img: "/pages/img/8.png",
        rare: "快乐级"
      },
      // 9.png
      {
        id: 9,
        name: "生活记录家",
        code: "KACA",
        desc: "你是校园里的光影捕手！用相机记录校园的春夏秋冬、日常点滴，每一张照片都藏着青春的故事，是校园里最会记录美好的生活家～",
        img: "/pages/img/9.png",
        rare: "文艺级"
      },
      // 10.png
      {
        id: 10,
        name: "考研达人",
        code: "PASS",
        desc: "你是校园里的考研卷王！图书馆、自习室是你的主战场，早出晚归、埋头苦读，目标明确、毅力惊人，用努力奔赴自己的研究生梦想～",
        img: "/pages/img/10.png",
        rare: "奋斗级"
      }
    ];
  },

  globalData: {}
});