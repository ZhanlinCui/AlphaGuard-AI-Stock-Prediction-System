import React, { useState } from 'react';
import { StockChart } from './StockChart';
import { ConfigPanel } from './ConfigPanel';
import { DecisionLog } from './DecisionLog';
import { AIConfigPanel } from './AIConfigPanel';
import { SentimentBadge } from './SentimentBadge';
import { api, StockData, Decision, SentimentResponse } from '@/lib/api';
import { motion } from 'framer-motion';
import { Bot, User } from 'lucide-react';

export const Dashboard: React.FC = () => {
    const [stockData, setStockData] = useState<StockData | null>(null);
    const [decision, setDecision] = useState<Decision | null>(null);
    const [sentiment, setSentiment] = useState<SentimentResponse | null>(null);
    const [aiReport, setAiReport] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [configMode, setConfigMode] = useState<'manual' | 'ai'>('manual');

    // Form state for manual config
    const [formConfig, setFormConfig] = useState({
        stockSymbol: 'AAPL',
        userLevel: 'Normal' as 'VIP' | 'Normal',
        entryPrice: null as number | null,
        accountBalance: 10000,
        tradeAmount: 2000,
    });

    const handleAIConfigGenerated = (config: any) => {
        // Apply AI-generated config to form
        if (config.userLevel) {
            setFormConfig(prev => ({ ...prev, userLevel: config.userLevel as 'VIP' | 'Normal' }));
        }
        if (config.stopLossThreshold) {
            // Convert threshold to entry price based on current price
            // Will be applied when evaluating
        }
        // Switch to manual mode to show applied config
        setTimeout(() => setConfigMode('manual'), 500);
    };

    const handleSubmit = async (config: {
        stockSymbol: string;
        userLevel: 'VIP' | 'Normal';
        entryPrice: number | null;
        accountBalance: number;
        tradeAmount: number;
    }) => {
        setLoading(true);
        setError(null);
        setFormConfig(config);

        try {
            // 1. Fetch stock data
            const stock = await api.getStockData(config.stockSymbol);
            setStockData(stock);

            // 2. Analyze sentiment with mock news
            try {
                const sentimentResult = await api.analyzeSentiment([], config.stockSymbol);
                setSentiment(sentimentResult);
            } catch (sentErr) {
                console.error('Sentiment analysis failed:', sentErr);
                setSentiment(null);
            }

            // 3. Evaluate trade
            const tradingContext = {
                user_level: config.userLevel,
                stock_symbol: config.stockSymbol,
                current_price: stock.current_price,
                entry_price: config.entryPrice,
                account_balance: config.accountBalance,
                trade_amount: config.tradeAmount,
            };

            const tradeDecision = await api.evaluateTrade(tradingContext);
            setDecision(tradeDecision);

            // 4. Generate AI report
            try {
                const reportData = {
                    action: tradeDecision.action,
                    reason: tradeDecision.reason,
                    estimated_fee: tradeDecision.estimated_fee,
                    drawdown_pct: tradeDecision.drawdown_pct,
                    position_pct: tradeDecision.position_pct,
                    sentiment_score: sentiment?.score || null,
                    stock_symbol: config.stockSymbol,
                    current_price: stock.current_price,
                };

                const reportResult = await api.generateReport(reportData);
                setAiReport(reportResult.report_text);
            } catch (reportErr) {
                console.error('Report generation failed:', reportErr);
                setAiReport(null);
            }

        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
            console.error('Error:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#030303] py-12 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
                            AlphaGuard Dashboard
                        </span>
                    </h1>
                    <p className="text-white/60 text-lg">
                        Intelligent stock prediction with AI-powered risk control
                    </p>
                </motion.div>

                {/* Error Banner */}
                {error && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-6 bg-red-500/10 border border-red-500/30 rounded-xl p-4"
                    >
                        <p className="text-red-400 text-center">{error}</p>
                    </motion.div>
                )}

                {/* Sentiment Display */}
                {sentiment && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mb-6 flex justify-center"
                    >
                        <SentimentBadge score={sentiment.score} summary={sentiment.summary} />
                    </motion.div>
                )}

                {/* Main Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Column - Config Panel with AI/Manual Toggle */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="lg:col-span-1"
                    >
                        {/* Mode Toggle */}
                        <div className="mb-4 flex gap-2 bg-white/[0.02] backdrop-blur-xl border border-white/[0.08] rounded-xl p-2">
                            <button
                                onClick={() => setConfigMode('manual')}
                                className={`flex-1 py-2 px-4 rounded-lg transition flex items-center justify-center gap-2 ${configMode === 'manual'
                                        ? 'bg-indigo-500/20 border border-indigo-500/30 text-white'
                                        : 'text-white/60 hover:text-white/80'
                                    }`}
                            >
                                <User className="h-4 w-4" />
                                Manual
                            </button>
                            <button
                                onClick={() => setConfigMode('ai')}
                                className={`flex-1 py-2 px-4 rounded-lg transition flex items-center justify-center gap-2 ${configMode === 'ai'
                                        ? 'bg-purple-500/20 border border-purple-500/30 text-white'
                                        : 'text-white/60 hover:text-white/80'
                                    }`}
                            >
                                <Bot className="h-4 w-4" />
                                AI Config
                            </button>
                        </div>

                        {/* Conditional Panel */}
                        {configMode === 'manual' ? (
                            <ConfigPanel onSubmit={handleSubmit} loading={loading} />
                        ) : (
                            <AIConfigPanel onConfigGenerated={handleAIConfigGenerated} />
                        )}
                    </motion.div>

                    {/* Right Column - Chart and Decision */}
                    <div className="lg:col-span-2 space-y-6">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                        >
                            <StockChart data={stockData} loading={loading} />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                        >
                            <DecisionLog decision={decision} aiReport={aiReport} />
                        </motion.div>
                    </div>
                </div>

                {/* Footer */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="mt-12 text-center text-white/30 text-sm"
                >
                    <p>Built with FastAPI, React, shadcn/ui • Powered by Rule Engine & Zhipu AI</p>
                </motion.div>
            </div>
        </div>
    );
};
