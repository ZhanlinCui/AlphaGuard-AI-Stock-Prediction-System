import React, { createContext, useContext, useState, useEffect } from 'react';

type Theme = 'light' | 'dark';
type Language = 'zh' | 'en';

interface AppContextType {
    theme: Theme;
    language: Language;
    toggleTheme: () => void;
    toggleLanguage: () => void;
    t: (key: string) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// 翻译字典
const translations = {
    zh: {
        // Header
        'header.title': 'AlphaGuard Dashboard',
        'header.subtitle': '智能股票预测与AI风控决策',

        // Mode Toggle
        'mode.manual': '手动配置',
        'mode.ai': 'AI配置',

        // Config Panel
        'config.title': '交易配置',
        'config.stockSymbol': '股票代码',
        'config.stockPlaceholder': '例如: AAPL, TSLA',
        'config.membership': '会员等级',
        'config.normal': '普通用户',
        'config.vip': 'VIP',
        'config.vipDiscount': '50% 费用折扣',
        'config.entryPrice': '入场价格（可选）',
        'config.entryPlaceholder': '用于止损计算',
        'config.entryHint': '如无持仓则留空',
        'config.accountBalance': '账户余额',
        'config.tradeAmount': '交易金额',
        'config.positionPercent': '占账户比例',
        'config.evaluate': '评估交易',
        'config.evaluating': '评估中...',

        // AI Config Panel
        'ai.title': 'AI 智能配置',
        'ai.subtitle': '用自然语言描述您的交易策略，AI将自动解析为配置参数',
        'ai.placeholder': '例如：我是VIP用户，如果亏损超过5%就止损，手续费打8折...',
        'ai.examples': '快速示例：',
        'ai.generate': '生成配置',
        'ai.generating': 'AI 解析中...',
        'ai.success': '配置已生成',
        'ai.applied': '✨ 配置已自动应用到交易表单',
        'ai.userLevel': '用户级别',
        'ai.stopLoss': '止损阈值',
        'ai.discountRate': '费率折扣',
        'ai.positionLimit': '仓位限制',

        // Sentiment
        'sentiment.market': '市场情绪',
        'sentiment.bearish': '悲观',
        'sentiment.neutral': '中性',
        'sentiment.bullish': '乐观',

        // Stock Chart
        'chart.loading': '加载股票数据中...',
        'chart.noData': '输入股票代码以查看图表',
        'chart.currentPrice': '当前价格',

        // Decision Log
        'decision.title': '决策日志',
        'decision.noData': '暂无交易决策。提交配置以查看结果。',
        'decision.riskTriggered': '风控触发',
        'decision.stopLossMsg': '已触发止损。建议卖出以减少损失。',
        'decision.positionLimitMsg': '超出仓位限制。无法按当前配置执行交易。',
        'decision.fee': '交易费用',
        'decision.drawdown': '当前回撤',
        'decision.positionSize': '仓位大小',
        'decision.aiReport': 'AI 投资顾问分析',
        'decision.footer': '决策由 AlphaGuard 规则引擎生成',

        // Footer
        'footer.text': '基于 FastAPI, React, shadcn/ui 构建 • 由规则引擎与智谱AI驱动',

        // Theme Toggle
        'theme.light': '日间模式',
        'theme.dark': '夜间模式',
    },
    en: {
        // Header
        'header.title': 'AlphaGuard Dashboard',
        'header.subtitle': 'Intelligent Stock Prediction with AI-Powered Risk Control',

        // Mode Toggle
        'mode.manual': 'Manual',
        'mode.ai': 'AI Config',

        // Config Panel
        'config.title': 'Trading Configuration',
        'config.stockSymbol': 'Stock Symbol',
        'config.stockPlaceholder': 'e.g., AAPL, TSLA',
        'config.membership': 'Membership Level',
        'config.normal': 'Normal User',
        'config.vip': 'VIP',
        'config.vipDiscount': '50% Fee Discount',
        'config.entryPrice': 'Entry Price (Optional)',
        'config.entryPlaceholder': 'For stop loss calculation',
        'config.entryHint': 'Leave empty if no existing position',
        'config.accountBalance': 'Account Balance',
        'config.tradeAmount': 'Trade Amount',
        'config.positionPercent': 'of account balance',
        'config.evaluate': 'Evaluate Trade',
        'config.evaluating': 'Evaluating...',

        // AI Config Panel
        'ai.title': 'AI Smart Configuration',
        'ai.subtitle': 'Describe your trading strategy in natural language, AI will parse it into configuration parameters',
        'ai.placeholder': 'e.g., I am a VIP user, stop loss at 5%, 20% fee discount...',
        'ai.examples': 'Quick Examples:',
        'ai.generate': 'Generate Config',
        'ai.generating': 'AI Parsing...',
        'ai.success': 'Config Generated',
        'ai.applied': '✨ Config auto-applied to trading form',
        'ai.userLevel': 'User Level',
        'ai.stopLoss': 'Stop Loss',
        'ai.discountRate': 'Fee Discount',
        'ai.positionLimit': 'Position Limit',

        // Sentiment
        'sentiment.market': 'Market Sentiment',
        'sentiment.bearish': 'Bearish',
        'sentiment.neutral': 'Neutral',
        'sentiment.bullish': 'Bullish',

        // Stock Chart
        'chart.loading': 'Loading stock data...',
        'chart.noData': 'Enter a stock symbol to view chart',
        'chart.currentPrice': 'Current Price',

        // Decision Log
        'decision.title': 'Decision Log',
        'decision.noData': 'No trading decision yet. Submit a configuration to see results.',
        'decision.riskTriggered': 'Risk Control Triggered',
        'decision.stopLossMsg': 'Stop loss has been triggered. Consider selling to minimize losses.',
        'decision.positionLimitMsg': 'Position limit exceeded. Trade cannot proceed as configured.',
        'decision.fee': 'Transaction Fee',
        'decision.drawdown': 'Current Drawdown',
        'decision.positionSize': 'Position Size',
        'decision.aiReport': 'AI Investment Advisor Analysis',
        'decision.footer': 'Decision generated by AlphaGuard Rule Engine',

        // Footer
        'footer.text': 'Built with FastAPI, React, shadcn/ui • Powered by Rule Engine & Zhipu AI',

        // Theme Toggle
        'theme.light': 'Light Mode',
        'theme.dark': 'Dark Mode',
    },
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [theme, setTheme] = useState<Theme>('dark');
    const [language, setLanguage] = useState<Language>('zh');

    useEffect(() => {
        // Load from localStorage
        const savedTheme = localStorage.getItem('theme') as Theme | null;
        const savedLanguage = localStorage.getItem('language') as Language | null;

        if (savedTheme) setTheme(savedTheme);
        if (savedLanguage) setLanguage(savedLanguage);
    }, []);

    useEffect(() => {
        // Apply theme to document
        document.documentElement.classList.toggle('light', theme === 'light');
        localStorage.setItem('theme', theme);
    }, [theme]);

    useEffect(() => {
        localStorage.setItem('language', language);
    }, [language]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'zh' ? 'en' : 'zh');
    };

    const t = (key: string): string => {
        return (translations[language] as Record<string, string>)[key] || key;
    };

    return (
        <AppContext.Provider value={{ theme, language, toggleTheme, toggleLanguage, t }}>
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useApp must be used within AppProvider');
    }
    return context;
};
