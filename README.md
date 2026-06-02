# 即刻租车微信小程序

这是一个原生微信小程序租车应用原型，可以直接用微信开发者工具打开当前目录运行。

## 功能

- 首页选车：城市、日期、关键词和车型筛选
- 车辆详情：车型规格、取还车信息、保障方案、增值服务
- 费用计算：按租期、保险和增值服务实时计算总价
- 订单记录：预订后写入本地缓存，可查看和取消本地订单

## 本地运行

1. 打开微信开发者工具。
2. 选择“导入项目”。
3. 项目目录选择 `C:\Users\xunzhi\Documents\租车app`。
4. AppID 可先使用测试号，或把 `project.config.json` 里的 `appid` 替换成你的真实小程序 AppID。

## 主要文件

- `app.json`：小程序页面和 tabBar 配置
- `pages/index/`：选车首页
- `pages/detail/`：车辆详情和预订
- `pages/orders/`：订单列表
- `utils/cars.js`：本地车辆数据
- `assets/car-hero.jpg`：首页和详情页车辆横幅图
"# rental_car_wechatapp" 
