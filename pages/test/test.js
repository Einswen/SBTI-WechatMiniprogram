const app = getApp();

Page({
  data: {
    totalCount: 12,
    currentIndex: 1,
    progress: 0,
    currentQuestion: {},
    answers: []
  },
  onLoad() {
    this.initQuestion();
  },
  initQuestion() {
    const questionList = app.globalData.questionList;
    const currentIndex = this.data.currentIndex;
    const currentQuestion = questionList.find(item => item.id === currentIndex) || {};
    const progress = (currentIndex / this.data.totalCount) * 100;
    this.setData({
      currentQuestion,
      progress
    });
  },
  selectOption(e) {
    const score = e.currentTarget.dataset.score;
    const currentIndex = this.data.currentIndex;
    const answers = [...this.data.answers, { id: currentIndex, score }];

    if (currentIndex === this.data.totalCount) {
      this.calcResult(answers);
    } else {
      this.setData({
        currentIndex: currentIndex + 1,
        answers
      }, () => {
        this.initQuestion();
      });
    }
  },
  skipQuestion() {
    const currentIndex = this.data.currentIndex;
    if (currentIndex === this.data.totalCount) {
      this.calcResult(this.data.answers);
    } else {
      this.setData({
        currentIndex: currentIndex + 1
      }, () => {
        this.initQuestion();
      });
    }
  },
  // 按总分匹配10种人格（可根据需求调整分数区间）
  calcResult(answers) {
    const totalScore = answers.reduce((sum, item) => sum + item.score, 0);
    const types = app.globalData.personalityTypes;
    let resultType = {};

    // 分数区间匹配（12题满分36分，按分数对应10种人格，可自行调整）
    if (totalScore >= 33) {
      resultType = types[9]; // 10.png 考研达人
    } else if (totalScore >= 30) {
      resultType = types[8]; // 9.png 生活记录家
    } else if (totalScore >= 27) {
      resultType = types[7]; // 8.png 活跃气氛组
    } else if (totalScore >= 24) {
      resultType = types[6]; // 7.png 运动健身达人
    } else if (totalScore >= 21) {
      resultType = types[5]; // 6.png 动物守护者
    } else if (totalScore >= 18) {
      resultType = types[4]; // 5.png 学生工作全能手
    } else if (totalScore >= 15) {
      resultType = types[3]; // 4.png 选课战略家
    } else if (totalScore >= 12) {
      resultType = types[2]; // 3.png 汇报仙人
    } else if (totalScore >= 9) {
      resultType = types[1]; // 2.png 时间调度大师
    } else {
      resultType = types[0]; // 1.png 金币规划师
    }

    // 补充总分
    resultType.score = totalScore;
    app.globalData.resultData = resultType;
    wx.navigateTo({
      url: '/pages/result/result'
    });
  }
});