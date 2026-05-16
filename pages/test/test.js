const app = getApp();
const { questionList, scoreResult } = require("../../data/susti");

function buildQuestion(question = { options: [] }, activeOptionIndex = null) {
  const labels = ["A", "B", "C", "D"];

  return {
    ...question,
    options: (question.options || []).map((option, index) => ({
      ...option,
      index,
      label: labels[index] || `${index + 1}`,
      text: option.title,
      className: activeOptionIndex === index ? "option-btn active" : "option-btn"
    }))
  };
}

Page({
  data: {
    totalCount: 0,
    currentIndex: 0,
    displayIndex: 1,
    progress: 0,
    currentQuestion: { options: [] },
    answers: [],
    isPrevDisabled: true
  },

  onLoad() {
    this.setData(
      {
        totalCount: questionList.length
      },
      () => {
        this.syncQuestion();
      }
    );
  },

  syncQuestion() {
    const { currentIndex, totalCount, answers } = this.data;
    const activeOptionIndex =
      typeof answers[currentIndex] === "number" ? answers[currentIndex] : null;
    const currentQuestion = buildQuestion(
      questionList[currentIndex] || { options: [] },
      activeOptionIndex
    );
    const progress = totalCount ? ((currentIndex + 1) / totalCount) * 100 : 0;

    this.setData({
      displayIndex: currentIndex + 1,
      currentQuestion,
      progress,
      isPrevDisabled: currentIndex === 0
    });
  },

  selectOption(e) {
    const optionIndex = Number(e.currentTarget.dataset.index);
    if (Number.isNaN(optionIndex)) {
      return;
    }

    const answers = [...this.data.answers];
    answers[this.data.currentIndex] = optionIndex;
    const isLastQuestion = this.data.currentIndex === this.data.totalCount - 1;

    this.setData(
      {
        answers
      },
      () => {
        if (isLastQuestion) {
          this.finishTest();
          return;
        }

        this.setData(
          {
            currentIndex: this.data.currentIndex + 1
          },
          () => {
            this.syncQuestion();
          }
        );
      }
    );
  },

  goPrev() {
    if (this.data.currentIndex === 0) {
      return;
    }

    this.setData(
      {
        currentIndex: this.data.currentIndex - 1
      },
      () => {
        this.syncQuestion();
      }
    );
  },

  finishTest() {
    const result = scoreResult(this.data.answers);
    app.globalData.resultData = result;
    wx.setStorageSync("sustiResult", result);

    wx.navigateTo({
      url: "/pages/result/result"
    });
  }
});
