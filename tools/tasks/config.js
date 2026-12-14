// 在 GitHub 修改本文件后发布。使用设备本地时间，含开始时刻，不含结束时刻。
// 每个任务按顺序完成各步。保留已有 id，以便关联历史记录。
export const TASKS = [
  {
    id: 'words',
    name: '每日记单词',
    // 分享卡只能验证“今日已学单词”，不能区分新学与复习。
    minimumWords: 50,
    get description() { return `记住 ${this.minimumWords} 个新单词`; },
    steps: [
      { start: '00:00', end: '21:00', action: '完成' }
    ]
  },
  {
    id: 'wake',
    name: '早起任务',
    description: '早起打卡',
    steps: [
      { start: '08:00', end: '08:05', action: '打卡' },
      { start: '09:00', end: '09:05', description: '第二次打卡', action: '完成' }
    ]
  }
];
