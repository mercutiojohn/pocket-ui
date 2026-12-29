Component({
  data: {
    snapStr: '',
    snapMax: 0,
    sheetHeight: 0,
    panelStyle: '',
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
        var maxPct = Math.round(arr[arr.length - 1] * 100)
        var winH = (wx.getSystemInfoSync ? wx.getSystemInfoSync() : {}).windowHeight || 0
        var panelH = Math.round((winH * maxPct) / 100)
        this.setData({
          snapStr: arr
            .map(function (f) {
              return Math.round(f * 100)
            })
            .join(','),
          snapMax: maxPct,
          sheetHeight: panelH,
          panelStyle: panelH ? 'height:' + panelH + 'px;display:flex;flex-direction:column;' : '',
        })
      }
    },
    ready() {
      if (!this.data.sheetHeight) this.measure()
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
