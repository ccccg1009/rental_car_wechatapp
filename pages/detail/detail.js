const { cars } = require('../../utils/cars')

const insuranceOptions = [
  { id: 'basic', name: '基础保障', price: 0, desc: '含基础车损保障' },
  { id: 'standard', name: '安心保障', price: 38, desc: '降低事故自付额' },
  { id: 'premium', name: '尊享保障', price: 68, desc: '更高额度和道路救援' }
]

const addonOptions = [
  { id: 'childSeat', name: '儿童座椅', price: 25 },
  { id: 'doorDelivery', name: '上门送车', price: 58 }
]

function getRentalDays(start, end) {
  const startTime = new Date(`${start}T00:00:00`).getTime()
  const endTime = new Date(`${end}T00:00:00`).getTime()
  const dayMs = 24 * 60 * 60 * 1000
  return Math.max(1, Math.ceil((endTime - startTime) / dayMs))
}

Page({
  data: {
    car: null,
    pickupCity: '',
    returnCity: '',
    pickupDate: '',
    returnDate: '',
    days: 1,
    insuranceOptions,
    addonOptions,
    selectedInsurance: 'standard',
    selectedAddons: {},
    priceLines: [],
    total: 0
  },

  onLoad(options) {
    const car = cars.find((item) => item.id === options.id) || cars[0]
    const pickupDate = options.pickupDate || '2026-06-05'
    const returnDate = options.returnDate || '2026-06-07'

    this.setData({
      car,
      pickupCity: decodeURIComponent(options.pickupCity || '上海'),
      returnCity: decodeURIComponent(options.returnCity || '上海'),
      pickupDate,
      returnDate,
      days: getRentalDays(pickupDate, returnDate)
    }, () => this.updateTotal())
  },

  onInsuranceTap(event) {
    this.setData({ selectedInsurance: event.currentTarget.dataset.id }, () => this.updateTotal())
  },

  onAddonTap(event) {
    const id = event.currentTarget.dataset.id
    const selectedAddons = Object.assign({}, this.data.selectedAddons, {
      [id]: !this.data.selectedAddons[id]
    })
    this.setData({ selectedAddons }, () => this.updateTotal())
  },

  updateTotal() {
    const car = this.data.car
    if (!car) return

    const rent = car.price * this.data.days
    const insurance = insuranceOptions.find((item) => item.id === this.data.selectedInsurance)
    const insuranceFee = insurance.price * this.data.days
    const addonFee = addonOptions.reduce((sum, item) => {
      return sum + (this.data.selectedAddons[item.id] ? item.price * this.data.days : 0)
    }, 0)
    const serviceFee = 20
    const total = rent + insuranceFee + addonFee + serviceFee

    this.setData({
      total,
      priceLines: [
        { name: `${car.name} × ${this.data.days}天`, value: rent },
        { name: `${insurance.name} × ${this.data.days}天`, value: insuranceFee },
        { name: '增值服务', value: addonFee },
        { name: '平台服务费', value: serviceFee }
      ]
    })
  },

  submitOrder() {
    const car = this.data.car
    const order = {
      id: `RC${Date.now()}`,
      carId: car.id,
      carName: car.name,
      carTag: car.tag,
      pickupCity: this.data.pickupCity,
      returnCity: this.data.returnCity,
      pickupDate: this.data.pickupDate,
      returnDate: this.data.returnDate,
      days: this.data.days,
      total: this.data.total,
      status: '待取车',
      createdAt: this.formatNow()
    }
    const orders = wx.getStorageSync('orders') || []
    wx.setStorageSync('orders', [order].concat(orders))
    wx.showToast({
      title: '预订成功',
      icon: 'success'
    })
    setTimeout(() => {
      wx.switchTab({
        url: '/pages/orders/orders'
      })
    }, 500)
  },

  formatNow() {
    const date = new Date()
    const y = date.getFullYear()
    const m = String(date.getMonth() + 1).padStart(2, '0')
    const d = String(date.getDate()).padStart(2, '0')
    const h = String(date.getHours()).padStart(2, '0')
    const min = String(date.getMinutes()).padStart(2, '0')
    return `${y}-${m}-${d} ${h}:${min}`
  }
})
