const app = getApp();

function getEmptyResult() {
  return {
    name: "",
    code: "",
    image: "",
    accent: "#74c686",
    surface: "#eef8f1",
    quote: "",
    description: "",
    keywords: [],
    habits: [],
    sceneEchoes: [],
    topMatches: [],
    hitCount: 0,
    totalQuestions: 0,
    matchPercent: 0
  };
}

Page({
  data: {
    result: getEmptyResult()
  },

  onLoad() {
    this.syncResult();
  },

  onShow() {
    this.syncResult();
  },

  syncResult() {
    const result = app.globalData.resultData || wx.getStorageSync("sustiResult");

    if (!result || !result.name || !result.code || !result.image) {
      wx.reLaunch({
        url: "/pages/index/index"
      });
      return;
    }

    this.setData({
      result
    });
  },

  restart() {
    app.globalData.resultData = null;
    wx.removeStorageSync("sustiResult");
    wx.reLaunch({
      url: "/pages/index/index"
    });
  },

  onShareAppMessage() {
    const { result } = this.data;

    return {
      title: `我的 SUSTI 类型是 ${result.name}`,
      path: "/pages/index/index"
    };
  }
});
