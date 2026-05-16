const { personalityTypes, questionList } = require("../../data/susti");

Page({
  data: {
    questionCount: 0,
    previewTypes: []
  },

  onLoad() {
    const types = personalityTypes;
    const previewOrder = [0, 1, 3, 5, 6, 11];

    this.setData({
      questionCount: questionList.length,
      previewTypes: previewOrder
        .map((index) => types[index])
        .filter(Boolean)
    });
  },

  startTest() {
    wx.navigateTo({
      url: "/pages/test/test"
    });
  },

  onShareAppMessage() {
    return {
      title: "测测你的 SUSTI 科大人格",
      path: "/pages/index/index"
    };
  }
});
