const { categories, cars } = require('../../utils/cars')

Page({
  data: {
    cities: ['上海', '杭州', '苏州', '南京', '北京', '深圳'],
    pickupCity: '上海',
    returnCity: '上海',
    pickupDate: '2026-06-05',
    returnDate: '2026-06-07',
    keyword: '',
    activeCategory: 'all',
    categories,
    cars,
    filteredCars: cars
  },

  onLoad() {
    this.updateList()
  },

  onKeywordInput(event) {
    this.setData({ keyword: event.detail.value }, () => this.updateList())
  },

  onCategoryTap(event) {
    this.setData({ activeCategory: event.currentTarget.dataset.id }, () => this.updateList())
  },

  onPickupCityChange(event) {
    this.setData({ pickupCity: this.data.cities[event.detail.value] })
  },

  onReturnCityChange(event) {
    this.setData({ returnCity: this.data.cities[event.detail.value] })
  },

  onPickupDateChange(event) {
    this.setData({ pickupDate: event.detail.value })
  },

  onReturnDateChange(event) {
    this.setData({ returnDate: event.detail.value })
  },

  updateList() {
    const keyword = this.data.keyword.trim().toLowerCase()
    const activeCategory = this.data.activeCategory
    const filteredCars = cars.filter((car) => {
      const matchCategory = activeCategory === 'all' || car.category === activeCategory
      const text = `${car.name}${car.tag}${car.power}${car.location}`.toLowerCase()
      return matchCategory && (!keyword || text.includes(keyword))
    })

    this.setData({ filteredCars })
  },

  goDetail(event) {
    const id = event.currentTarget.dataset.id
    const query = [
      `id=${id}`,
      `pickupCity=${encodeURIComponent(this.data.pickupCity)}`,
      `returnCity=${encodeURIComponent(this.data.returnCity)}`,
      `pickupDate=${this.data.pickupDate}`,
      `returnDate=${this.data.returnDate}`
    ].join('&')

    wx.navigateTo({
      url: `/pages/detail/detail?${query}`
    })
  }
})
