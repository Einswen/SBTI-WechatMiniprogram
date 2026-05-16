// pages/index/index.js
Page({
  data: {},

  onLoad() {},

  // 修复：确保方法挂载到 Page 实例上，缩进与 onLoad 保持一致
  startTest() {
    wx.navigateTo({
      url: "/pages/test/test"
    });
  }
});