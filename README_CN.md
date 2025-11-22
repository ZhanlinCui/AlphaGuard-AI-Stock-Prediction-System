# AlphaGuard - AI驱动的智能股票预测与风控系统

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python 3.13+](https://img.shields.io/badge/python-3.13+-blue.svg)](https://www.python.org/downloads/)
[![React 18](https://img.shields.io/badge/react-18.2-blue.svg)](https://reactjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.109+-green.svg)](https://fastapi.tiangolo.com/)

[English](README.md) | [中文文档](README_CN.md)

一个由人工智能驱动的智能股票交易决策系统，支持自然语言规则配置、市场情绪分析和自动化风险控制。采用 FastAPI、React 和智谱AI GLM-4 构建。

![AlphaGuard Dashboard](https://via.placeholder.com/800x400?text=AlphaGuard+控制面板)

## ✨ 核心功能

### 基础交易系统
- **📊 股票数据与预测**：通过 yfinance 获取实时股票数据，支持 MA5/MA20 技术指标
- **🎯 规则引擎**：独立的规则引擎类，支持 VIP 折扣和风险控制
- **⚠️ 风险管理**：
  - 止损触发（回撤 -5% 时自动卖出）
  - 仓位限制（单笔交易不超过账户余额的 20%）
- **📈 交互式图表**：使用 Recharts 实现的实时股票图表可视化

### AI 增强功能（v2.0）
- **🤖 自然语言转规则**：将口语化的指令转换为交易配置
  - 示例："我是VIP用户，亏损5%止损，费率打8折" → JSON配置
  - 由智谱AI GLM-4-flash 驱动
- **📰 市场情绪分析**：基于新闻标题的AI情绪评分系统（0-100分）
- **📝 智能复盘报告**：AI生成专业的投资顾问建议

### UI/UX 增强
- **🌓 主题切换**：日间/夜间模式，流畅过渡动画
- **🌍 语言切换**：中英文双语支持（50+ 翻译条目）
- **🎨 高端设计**：玻璃态深色主题，渐变动画效果
- **📱 响应式布局**：移动端友好的自适应设计

## 🚀 快速开始

### 环境要求
- Python 3.13+
- Node.js 18+
- npm 或 yarn

### 后端安装

```bash
# 进入后端目录
cd backend

# 安装依赖
pip install -r requirements.txt

# 启动服务器
uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

后端将运行在 `http://localhost:8000`
- API文档：`http://localhost:8000/docs`

### 前端安装

```bash
# 进入前端目录
cd frontend

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

前端将运行在 `http://localhost:3000`

## 📖 使用说明

### 手动配置
1. 输入股票代码（如 AAPL、TSLA）
2. 选择会员等级（普通用户/VIP）
3. 设置入场价格（可选，用于止损计算）
4. 输入账户余额和交易金额
5. 点击"评估交易"

### AI 配置
1. 点击"AI Config"标签
2. 用自然语言描述您的策略：
   ```
   我是VIP用户，如果亏损超过5%就止损，费率打8折
   ```
3. 点击"生成配置"
4. AI自动解析并填充表单

### 主题与语言
- **主题切换**：点击右上角太阳/月亮图标切换日间/夜间模式
- **语言切换**：点击"中文/EN"按钮切换界面语言

## 🏗️ 项目架构

### 后端（FastAPI）
```
backend/
├── app.py              # FastAPI 主应用
├── models.py           # Pydantic 数据模型
├── rule_engine.py      # 核心业务逻辑引擎
├── stock_predictor.py  # 股票数据与预测
├── ai_service.py       # 智谱AI集成
└── test_rule_engine.py # 单元测试
```

**API 端点：**
- `GET /api/stock/{symbol}` - 获取股票数据
- `POST /api/evaluate` - 评估交易决策
- `POST /api/ai/parse_rules` - 解析自然语言配置
- `POST /api/ai/analyze_sentiment` - 分析市场情绪
- `POST /api/ai/generate_report` - 生成AI报告

### 前端（React + TypeScript）
```
frontend/src/
├── components/
│   ├── Dashboard.tsx          # 主控制面板
│   ├── ConfigPanel.tsx        # 手动配置面板
│   ├── AIConfigPanel.tsx      # AI配置面板
│   ├── StockChart.tsx         # 股票价格图表
│   ├── DecisionLog.tsx        # 交易决策显示
│   ├── SentimentBadge.tsx     # 市场情绪指示器
│   └── ThemeLanguageToggle.tsx # 主题与语言切换
├── contexts/
│   └── AppContext.tsx         # 全局状态与翻译
└── lib/
    └── api.ts                 # API客户端
```

## 🧪 测试

### 后端单元测试
```bash
cd backend
python test_rule_engine.py
```

**测试覆盖：**
- ✅ VIP折扣计算
- ✅ 止损触发逻辑
- ✅ 仓位限制验证
- ✅ 正常交易审批

### 手动测试
1. **VIP折扣**：验证VIP用户享受50%费用减免
2. **止损**：测试回撤-5%触发SELL动作
3. **AI配置**：输入中文文本验证JSON解析
4. **情绪分析**：检查0-100分值显示和颜色编码

## 📊 技术栈

### 后端
- **框架**：FastAPI 0.109+
- **数据验证**：Pydantic 2.5+
- **股票数据**：yfinance 0.2.30+
- **AI服务**：智谱AI SDK 2.0+
- **数据处理**：Pandas、NumPy

### 前端
- **框架**：React 18.2 + TypeScript
- **构建工具**：Vite 5.1
- **样式**：Tailwind CSS 3.4
- **UI组件**：shadcn/ui
- **图表**：Recharts 2.12
- **动画**：Framer Motion 11.0
- **图标**：Lucide React 0.316

## 🔐 配置

### 环境变量（生产环境）
在后端目录创建 `.env` 文件：

```env
ZHIPU_API_KEY=你的API密钥
ENABLE_MOCK_DATA=false
CORS_ORIGINS=https://yourdomain.com
```

**安全提示：**
- 切勿将API密钥提交到版本控制
- 使用环境变量存储敏感数据
- 生产环境启用CORS限制

## 📈 性能指标

| 指标 | 数值 |
|-----|------|
| 后端响应时间 | < 200ms（不含AI调用）|
| AI API响应 | < 3s（智谱AI GLM-4）|
| 前端加载 | < 1s |
| 图表渲染 | < 100ms |

## 🤝 贡献

欢迎贡献代码！请遵循以下步骤：

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/amazing-feature`)
3. 提交更改 (`git commit -m '添加某个很棒的功能'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 开启 Pull Request

## 📄 开源协议

本项目采用 MIT 协议 - 详见 [LICENSE](LICENSE) 文件

## 🙏 致谢

- **智谱AI** 提供 GLM-4 模型 API
- **yfinance** 提供股票市场数据
- **shadcn/ui** 提供精美的UI组件
- **FastAPI** 提供优秀的Python框架

## 📞 联系方式

- **作者**：Zhanlin Cui
- **GitHub**：[@ZhanlinCui](https://github.com/ZhanlinCui)
- **仓库地址**：[AlphaGuard-AI-Stock-Prediction-System](https://github.com/ZhanlinCui/AlphaGuard-AI-Stock-Prediction-System)

## 🗺️ 未来规划

- [ ] 实时 WebSocket 数据流
- [ ] 更多技术指标（RSI、MACD、布林带）
- [ ] 用户身份验证和投资组合管理
- [ ] 回测功能
- [ ] 移动应用（React Native）

---

**⭐ 如果这个项目对您有帮助，请考虑给个星标！**
