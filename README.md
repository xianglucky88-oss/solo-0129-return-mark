# 回标联赛

赛务先设扇区、门标和封线，选手交替投掷或休息，裁判逐投复核落区、回接及榜单。

## 在 Linux 上运行

需要 Node.js 20 或更新版本和 npm。前端是原生 HTML、CSS、JavaScript 和 Canvas。服务端使用 Node.js 标准库。仓库没有 npm 依赖。

```sh
npm run build
npm start
```

浏览器打开 `http://127.0.0.1:4129`。要更改监听地址或端口，可以运行 `HOST=0.0.0.0 PORT=4129 npm start`。`.env.example` 列出可用的环境变量。

## 输入、操作与输出

- 版本 1 的比赛档 JSON，含 6 至 12 个扇区、风档、2 至 4 位选手、回合数和逐投动作。
- 首页自动加载合成样例。可用页面参数重新计算，也可展开「编辑计算输入」，修改 JSON 后点击「应用 JSON」。
- 包含逐投证据、排名、下一投风档的 JSON。比赛档可另存并导入续赛。
- `GET /api/return-mark/example` 返回可提交的样例。`POST /api/return-mark/play` 接收 `application/json`。

## 验证

```sh
npm run build
npm run check
npm run verify:http
```

构建检查所有 JavaScript 模块语法并加载代表性样例。领域检查运行 10 项确定性算例，HTTP 冒烟检查调用同一服务入口。确定性扇区模型用于游戏判分，专业飞行仿真和网络对战留待后续。
