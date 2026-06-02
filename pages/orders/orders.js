Page({
  data: {
    orders: []
  },

  onShow() {
    this.loadOrders()
  },

  loadOrders() {
    this.setData({
      orders: wx.getStorageSync('orders') || []
    })
  },

  removeOrder(event) {
    const id = event.currentTarget.dataset.id
    const orders = this.data.orders.filter((item) => item.id !== id)
    wx.setStorageSync('orders', orders)
    this.setData({ orders })
    wx.showToast({
      title: '已取消',
      icon: 'none'
    })
  },

  clearOrders() {
    wx.showModal({
      title: '清空订单',
      content: '确定清空本地订单记录吗？',
      success: (res) => {
        if (!res.confirm) return
        wx.removeStorageSync('orders')
        this.setData({ orders: [] })
      }
    })
  },

  goHome() {
    wx.switchTab({
      url: '/pages/index/index'
    })
  }
})
