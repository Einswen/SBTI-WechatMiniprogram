const app = getApp();

Page({
  data: {
    result: {}
  },
  onLoad() {
    this.setData({
      result: app.globalData.resultData
    });
  },
  restart() {
    // 重置答案，返回首页
    app.globalData.answers = [];
    wx.navigateBack({
      delta: 2
    });
  }
});