# MANDATE · 国家经营模拟

> 仓库地址：https://github.com/FQM-0/culiu-Daniel-mandate

## 项目简介

一款运行在浏览器里的国家经营模拟游戏。开局从 **196 个真实国家**里随机抽一个（数据基于 2025 年 IMF、联合国人口与 SIPRI 口径的估算），坐上执政席；接下来十年里立法、结盟、组建联邦、开战，任期结束后世界进入「Great Upheaval」崩坏期——要在乱局中成为唯一幸存国，登上世界领奖台。

游戏逻辑与全部国家/城市/地图数据都打包在前端，后端只做页面托管，不保存对局。

## 主要功能

- **随机执政**：196 国真实数据，含人口、经济、军力、政体与 2025 年在任领导人
- **十年治理**：法案、外交结盟、联邦合并、宣战与停战，每回合结算国内稳定度与经济
- **世界地图**：`map-data.js` 提供国家边界路径，`cities-data.js` 提供主要城市坐标，支持地图点击与势力着色
- **崩坏期（Great Upheaval）**：任期结束后全球秩序瓦解，进入生存模式争夺唯一幸存国
- **双人对战**：`draw-pvp` 入口支持同一设备双人轮流执政对战
- **规则引导**：内置 How to Play 与每步操作说明，纯 SVG 图标无外部图片依赖

## 技术栈

| 层 | 技术 |
|---|---|
| 后端 | Python 3.13 + Flask 3.1（只做 `render_template` 与静态托管） |
| 前端 | 原生 JS（无框架、无构建），数据以 JS 模块形式内嵌 |
| 数据 | `data.js` 133 KB（国家档案）、`map-data.js` 113 KB（地图路径）、`cities-data.js` 80 KB（城市坐标） |
| 规则引擎 | `engine.js` 99 KB（回合结算、外交、战争、崩坏期） |
| 交互渲染 | `game.js` 129 KB（界面状态机、地图绘制、事件弹层） |
| 线上运行 | gunicorn（`gunicorn app:app`） |

## 项目架构

```
world-sim-flask/
├── app.py                  Flask 入口：/ 与 /healthz
├── requirements.txt        flask / werkzeug / gunicorn（版本已锁定）
├── check.py                deploy-kit-v1 部署自检（12 项）
├── templates/
│   └── index.html          单页骨架：标题页、抽国、执政面板、地图、结算（含 SVG 图标库）
├── static/
│   ├── style.css           全站样式（95 KB）
│   └── js/
│       ├── data.js         196 国档案（人口/经济/军力/领导人）
│       ├── map-data.js     国家边界路径数据
│       ├── cities-data.js  主要城市坐标
│       ├── engine.js       规则引擎：回合、外交、战争、崩坏期结算
│       └── game.js         界面状态机与地图渲染
└── data/                   运行时目录（自动创建，已被 .gitignore 忽略）
```

## 环境变量

| 变量 | 默认值 | 说明 |
|---|---|---|
| `DATA_DIR` | 项目根目录下的 `data/` | 运行时目录；本项目不落库，保留该目录以统一部署约定 |

## 本地运行 / 部署

```bash
pip install -r requirements.txt

# 本地调试
flask --app app run --port 5055 --host 0.0.0.0

# 线上
gunicorn app:app
```

## 自检

```bash
python check.py
```

预期输出「全部 12 项通过，可以提交到 GitHub 了」。
