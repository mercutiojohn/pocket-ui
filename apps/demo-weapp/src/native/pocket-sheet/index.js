Component({
  data: {
    snapStr: '',
    sheetHeight: 0,
  },
  lifetimes: {
    attached() {
      var app = getApp()
      var cfg = app && app.globalData && app.globalData.__pocketSheetConfig
      var snaps = cfg && cfg.snapPoints
      if (snaps && snaps.length) {
        var arr = snaps.slice().sort(function (a, b) {
          return a - b
        })
        this.setData({
          snapStr: arr
            .map(function (f) {
              return Math.round(f * 100)
            })
            .join(','),
        })
      }
    },
    ready() {
      this.measure()
    },
  },
  methods: {
    measure() {
      var self = this
      this.createSelectorQuery()
        .select('.pocket-sheet')
        .boundingClientRect(function (r) {
          if (r && r.height) self.setData({ sheetHeight: Math.round(r.height) })
        })
        .exec()
    },
    onSettle(payload) {
      // 原生组件事件在 Taro React 侧无法直接 bind，先用 getApp().globalData 桥接（MVP）
      var app = getApp()
      var bridge = app && app.globalData && app.globalData.__pocketSheetSettle
      if (typeof bridge === 'function') bridge(payload)
      this.triggerEvent('settle', payload)
    },
    onSnap(payload) {
      var app = getApp()
      var cb = app && app.globalData && app.globalData.__pocketSheetSnap
      if (typeof cb === 'function') cb(payload)
      this.triggerEvent('snap', payload)
    },
  },
})
