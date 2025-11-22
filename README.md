# AlphaGuard - AI-Powered Stock Prediction & Risk Control System

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python 3.13+](https://img.shields.io/badge/python-3.13+-blue.svg)](https://www.python.org/downloads/)
[![React 18](https://img.shields.io/badge/react-18.2-blue.svg)](https://reactjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.109+-green.svg)](https://fastapi.tiangolo.com/)

[English](README.md) | [中文文档](README_CN.md)

An intelligent stock trading decision system powered by AI, featuring natural language rule configuration, market sentiment analysis, and automated risk control. Built with FastAPI, React, and Zhipu AI GLM-4.

![AlphaGuard Dashboard](https://via.placeholder.com/800x400?text=AlphaGuard+Dashboard)

## ✨ Features

### Core Trading System
- **📊 Stock Data & Prediction**: Real-time stock data via yfinance with MA5/MA20 technical indicators
- **🎯 Rule Engine**: Independent rule engine class with VIP discount and risk control
- **⚠️ Risk Management**: 
  - Stop-loss trigger (automatic sell at -5% drawdown)
  - Position limit (max 20% of account balance per trade)
- **📈 Interactive Charts**: Real-time stock charts with Recharts visualization

### AI-Powered Features (v2.0)
- **🤖 Natural Language to Rules**: Convert plain language instructions into trading configurations
  - Example: "I'm a VIP user, stop loss at 5%, 20% discount" → JSON config
  - Powered by Zhipu AI GLM-4-flash
- **📰 Market Sentiment Analysis**: AI-driven sentiment scoring (0-100) based on news headlines
- **📝 Smart Reporting**: AI-generated investment advisor reports in professional language

### UI/UX Enhancements
- **🌓 Theme Toggle**: Light/Dark mode with smooth transitions
- **🌍 Language Toggle**: Chinese/English bilingual support (50+ translations)
- **🎨 Premium Design**: Glassmorphism dark theme with gradient animations
- **📱 Responsive**: Mobile-friendly adaptive layout

## 🚀 Quick Start

### Prerequisites
- Python 3.13+
- Node.js 18+
- npm or yarn

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
pip install -r requirements.txt

# Start the server
uvicorn app:app --reload --host 0.0.0.0 --port 8000
```

Backend will run at `http://localhost:8000`
- API Documentation: `http://localhost:8000/docs`

### Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will run at `http://localhost:3000`

## 📖 Usage

### Manual Configuration
1. Enter stock symbol (e.g., AAPL, TSLA)
2. Select membership level (Normal/VIP)
3. Set entry price (optional, for stop-loss calculation)
4. Enter account balance and trade amount
5. Click "Evaluate Trade"

### AI Configuration
1. Click "AI Config" tab
2. Describe your strategy in natural language:
   ```
   I'm a VIP user, if loss exceeds 5% then stop loss, 20% fee discount
   ```
3. Click "Generate Config"
4. AI parses and auto-fills the form

### Theme & Language
- **Theme**: Click sun/moon icon (top-right) to toggle light/dark mode
- **Language**: Click "中文/EN" button to switch interface language

## 🏗️ Architecture

### Backend (FastAPI)
```
backend/
├── app.py              # Main FastAPI application
├── models.py           # Pydantic data models
├── rule_engine.py      # Core business logic engine
├── stock_predictor.py  # Stock data & prediction
├── ai_service.py       # Zhipu AI integration
└── test_rule_engine.py # Unit tests
```

**API Endpoints:**
- `GET /api/stock/{symbol}` - Fetch stock data
- `POST /api/evaluate` - Evaluate trading decision
- `POST /api/ai/parse_rules` - Parse natural language config
- `POST /api/ai/analyze_sentiment` - Analyze market sentiment
- `POST /api/ai/generate_report` - Generate AI report

### Frontend (React + TypeScript)
```
frontend/src/
├── components/
│   ├── Dashboard.tsx          # Main dashboard
│   ├── ConfigPanel.tsx        # Manual configuration
│   ├── AIConfigPanel.tsx      # AI-powered configuration
│   ├── StockChart.tsx         # Stock price chart
│   ├── DecisionLog.tsx        # Trading decision display
│   ├── SentimentBadge.tsx     # Market sentiment indicator
│   └── ThemeLanguageToggle.tsx # Theme & language switcher
├── contexts/
│   └── AppContext.tsx         # Global state & translations
└── lib/
    └── api.ts                 # API client
```

## 🧪 Testing

### Backend Unit Tests
```bash
cd backend
python test_rule_engine.py
```

**Test Coverage:**
- ✅ VIP discount calculation
- ✅ Stop-loss trigger logic
- ✅ Position limit validation
- ✅ Normal trade approval

### Manual Testing
1. **VIP Discount**: Verify 50% fee reduction for VIP users
2. **Stop Loss**: Test -5% drawdown triggers SELL action
3. **AI Config**: Input Chinese text and verify JSON parsing
4. **Sentiment**: Check 0-100 score display with color coding

## 📊 Technology Stack

### Backend
- **Framework**: FastAPI 0.109+
- **Data Validation**: Pydantic 2.5+
- **Stock Data**: yfinance 0.2.30+
- **AI Service**: Zhipu AI SDK 2.0+
- **Data Processing**: Pandas, NumPy

### Frontend
- **Framework**: React 18.2 + TypeScript
- **Build Tool**: Vite 5.1
- **Styling**: Tailwind CSS 3.4
- **UI Components**: shadcn/ui
- **Charts**: Recharts 2.12
- **Animations**: Framer Motion 11.0
- **Icons**: Lucide React 0.316

## 🔐 Configuration

### Environment Variables (Production)
Create a `.env` file in the backend directory:

```env
ZHIPU_API_KEY=your_api_key_here
ENABLE_MOCK_DATA=false
CORS_ORIGINS=https://yourdomain.com
```

**Security Notes:**
- Never commit API keys to version control
- Use environment variables for sensitive data
- Enable CORS restrictions in production

## 📈 Performance

| Metric | Value |
|--------|-------|
| Backend Response | < 200ms (excluding AI calls) |
| AI API Response | < 3s (Zhipu AI GLM-4) |
| Frontend Load | < 1s |
| Chart Rendering | < 100ms |

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Zhipu AI** for providing GLM-4 model API
- **yfinance** for stock market data
- **shadcn/ui** for beautiful UI components
- **FastAPI** for the excellent Python framework

## 📞 Contact

- **Author**: Zhanlin Cui
- **GitHub**: [@ZhanlinCui](https://github.com/ZhanlinCui)
- **Repository**: [AlphaGuard-AI-Stock-Prediction-System](https://github.com/ZhanlinCui/AlphaGuard-AI-Stock-Prediction-System)

## 🗺️ Roadmap

- [ ] Real-time WebSocket data streaming
- [ ] More technical indicators (RSI, MACD, Bollinger Bands)
- [ ] User authentication and portfolio management
- [ ] Backtesting functionality
- [ ] Mobile app (React Native)

---

**⭐ If you find this project useful, please consider giving it a star!**
