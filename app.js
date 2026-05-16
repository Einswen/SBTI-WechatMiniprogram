const { personalityTypes, questionList } = require("./data/susti");

App({
  onLaunch() {
    this.globalData.personalityTypeMap = personalityTypes.reduce((map, item) => {
      map[item.id] = item;
      return map;
    }, {});
  },

  globalData: {
    personalityTypes,
    questionList,
    personalityTypeMap: {},
    resultData: null
  }
});
