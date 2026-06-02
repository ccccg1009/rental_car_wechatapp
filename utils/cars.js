const categories = [
  { id: 'all', name: '全部' },
  { id: 'economy', name: '经济型' },
  { id: 'suv', name: 'SUV' },
  { id: 'ev', name: '新能源' },
  { id: 'business', name: '商务' }
]

const cars = [
  {
    id: 'civic-01',
    name: '本田思域',
    category: 'economy',
    tag: '省油代步',
    price: 168,
    rating: 4.8,
    seats: 5,
    power: '燃油',
    transmission: '自动挡',
    range: '不限里程',
    location: '虹桥枢纽店',
    color: '#dff4f1',
    feature: ['倒车影像', '蓝牙音乐', '低油耗']
  },
  {
    id: 'modely-02',
    name: '特斯拉 Model Y',
    category: 'ev',
    tag: '热门新能源',
    price: 368,
    rating: 4.9,
    seats: 5,
    power: '纯电',
    transmission: '自动挡',
    range: '续航 545km',
    location: '浦东机场店',
    color: '#eaf1ff',
    feature: ['智能辅助', '快充支持', '全景天幕']
  },
  {
    id: 'rav4-03',
    name: '丰田 RAV4',
    category: 'suv',
    tag: '家庭出游',
    price: 258,
    rating: 4.7,
    seats: 5,
    power: '混动',
    transmission: '自动挡',
    range: '不限里程',
    location: '静安寺店',
    color: '#fff4d7',
    feature: ['大后备箱', '儿童座椅可选', '四驱版本']
  },
  {
    id: 'gl8-04',
    name: '别克 GL8',
    category: 'business',
    tag: '商务接待',
    price: 428,
    rating: 4.8,
    seats: 7,
    power: '燃油',
    transmission: '自动挡',
    range: '不限里程',
    location: '陆家嘴店',
    color: '#f1edf8',
    feature: ['航空座椅', '双侧电滑门', '超大空间']
  }
]

module.exports = {
  categories,
  cars
}
