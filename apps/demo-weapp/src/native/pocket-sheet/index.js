Component({
  methods: {
    onSettle(payload) {
      // 原生组件事件在 Taro React 侧无法直接 bind，先用 getApp().globalData 桥接（MVP）
      var app = getApp()
      var bridge = app && app.globalData && app.globalData.__pocketSheetSettle
      if (typeof bridge === 'function') bridge(payload)
      this.triggerEvent('settle', payload)
    }
  }
})
