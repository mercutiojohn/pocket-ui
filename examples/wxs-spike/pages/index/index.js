Page({
  data: {
    log: 'ready',
    logicCalls: 0
  },
  onDragStart(payload) {
    this.setData({
      log: 'dragstart y=' + (payload && payload.y),
      logicCalls: this.data.logicCalls + 1
    })
  },
  onSettle(payload) {
    this.setData({
      log: 'settle dy=' + (payload && payload.dy),
      logicCalls: this.data.logicCalls + 1
    })
  }
})
