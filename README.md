# 栖选 AI 酒店推荐

原生 HTML、CSS 和 JavaScript 课程项目。输入一句住宿需求，页面展示识别到的城市、每晚预算、偏好和推荐理由，并自动回填表单。可查看酒店实拍、导航、房型和模拟库存，按入住晚数计算模拟预订总价。当前数据覆盖上海、杭州和成都。实拍照片来源与许可列在详情页。

## 本地使用

打开 index.html 默认进入 AI 模拟演示，无需 API Key、后端或 npm。试试「杭州西湖，每晚不超过500元」，查询后查看解析结果和房型。要测试预订，在表单选择有效入住、退房日期。模拟模式也支持按顺序写两个 YYYY-MM-DD 日期。

## 切换真实大模型

点右上角「模式」，选择「真实大模型 Worker」，填写你已部署的 HTTPS Worker 地址。Worker 应处理 POST 和 CORS OPTIONS，从服务端环境变量读取大模型密钥。页面不接收模型密钥。真实模式使用模型理解偏好，酒店资料、房价与库存仍来自本地示例。

请求 JSON 为 { "text": "杭州西湖，每晚不超过500元", "form": { "city": "", "budget": 0, "checkin": "", "checkout": "" }, "hotels": [...] }。候选含 id、city、name、price、tags。

Worker 返回 JSON，例如 { "city": "杭州", "budget": 500, "preferences": ["西湖"], "checkin": null, "checkout": null, "recommendations": [{ "id": 1, "reason": "靠近西湖，模拟每晚价格在预算内。" }] }。缺失条件用 null 或空数组，日期采用 YYYY-MM-DD。提示模型只依据提供的候选，不编造设施、价格或库存。Worker 必须允许网页部署域的 CORS 请求，允许 POST 和 Content-Type 请求头。请求失败时页面显示回退状态。外部 Worker 需要单独部署和配置。

## GitHub Pages 部署

1. 新建公开仓库，把 index.html、style.css、app.js、README.md、.nojekyll 和整个 images 文件夹上传到 main 分支根目录。用 Add file → Upload files 上传时，拖入解压后的文件及 images 文件夹，保留目录层级。
2. 打开 Settings → Pages，选 Deploy from a branch，选择 main 和 /(root)，点击 Save。
3. 在 Actions 确认 Pages 任务成功后，在 Settings → Pages 点 Visit site。核对查询结果、图片与手机布局。照片用 ./images/hotel-0.jpg 等相对路径，部署在仓库子路径下也可加载。

