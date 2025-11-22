import React, { useState } from 'react';
import { Search, DollarSign, TrendingUp, Crown } from 'lucide-react';

interface ConfigPanelProps {
    onSubmit: (config: {
        stockSymbol: string;
        userLevel: 'VIP' | 'Normal';
        entryPrice: number | null;
        accountBalance: number;
        tradeAmount: number;
    }) => void;
    loading: boolean;
}

export const ConfigPanel: React.FC<ConfigPanelProps> = ({ onSubmit, loading }) => {
    const [stockSymbol, setStockSymbol] = useState('AAPL');
    const [userLevel, setUserLevel] = useState<'VIP' | 'Normal'>('Normal');
    const [entryPrice, setEntryPrice] = useState('');
    const [accountBalance, setAccountBalance] = useState('10000');
    const [tradeAmount, setTradeAmount] = useState('2000');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({
            stockSymbol: stockSymbol.toUpperCase(),
            userLevel,
            entryPrice: entryPrice ? parseFloat(entryPrice) : null,
            accountBalance: parseFloat(accountBalance),
            tradeAmount: parseFloat(tradeAmount),
        });
    };

    return (
        <div className="w-full bg-white/[0.02] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <TrendingUp className="h-6 w-6 text-indigo-400" />
                Trading Configuration
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
                {/* Stock Symbol */}
                <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                        Stock Symbol
                    </label>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
                        <input
                            type="text"
                            value={stockSymbol}
                            onChange={(e) => setStockSymbol(e.target.value)}
                            placeholder="e.g., AAPL, TSLA"
                            className="w-full pl-10 pr-4 py-3 bg-white/[0.05] border border-white/[0.1] rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                            required
                        />
                    </div>
                </div>

                {/* User Level Toggle */}
                <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                        Membership Level
                    </label>
                    <div className="flex gap-3">
                        <button
                            type="button"
                            onClick={() => setUserLevel('Normal')}
                            className={`flex-1 py-3 px-4 rounded-lg border transition ${userLevel === 'Normal'
                                    ? 'bg-indigo-500/20 border-indigo-500 text-white'
                                    : 'bg-white/[0.03] border-white/[0.1] text-white/60 hover:border-white/[0.2]'
                                }`}
                        >
                            Normal User
                        </button>
                        <button
                            type="button"
                            onClick={() => setUserLevel('VIP')}
                            className={`flex-1 py-3 px-4 rounded-lg border transition flex items-center justify-center gap-2 ${userLevel === 'VIP'
                                    ? 'bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border-amber-500 text-amber-300'
                                    : 'bg-white/[0.03] border-white/[0.1] text-white/60 hover:border-white/[0.2]'
                                }`}
                        >
                            <Crown className="h-4 w-4" />
                            VIP
                        </button>
                    </div>
                    {userLevel === 'VIP' && (
                        <p className="mt-2 text-xs text-amber-400/80 flex items-center gap-1">
                            <span>✨</span>
                            <span>50% fee discount applied</span>
                        </p>
                    )}
                </div>

                {/* Entry Price */}
                <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                        Entry Price (Optional)
                    </label>
                    <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
                        <input
                            type="number"
                            step="0.01"
                            value={entryPrice}
                            onChange={(e) => setEntryPrice(e.target.value)}
                            placeholder="For stop loss calculation"
                            className="w-full pl-10 pr-4 py-3 bg-white/[0.05] border border-white/[0.1] rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                        />
                    </div>
                    <p className="mt-1 text-xs text-white/40">Leave empty if no existing position</p>
                </div>

                {/* Account Balance */}
                <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                        Account Balance
                    </label>
                    <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
                        <input
                            type="number"
                            step="0.01"
                            value={accountBalance}
                            onChange={(e) => setAccountBalance(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-white/[0.05] border border-white/[0.1] rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                            required
                        />
                    </div>
                </div>

                {/* Trade Amount */}
                <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                        Trade Amount
                    </label>
                    <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
                        <input
                            type="number"
                            step="0.01"
                            value={tradeAmount}
                            onChange={(e) => setTradeAmount(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-white/[0.05] border border-white/[0.1] rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                            required
                        />
                    </div>
                    <p className="mt-1 text-xs text-white/40">
                        {((parseFloat(tradeAmount) / parseFloat(accountBalance)) * 100).toFixed(1)}% of account balance
                    </p>
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white font-semibold rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/30"
                >
                    {loading ? 'Evaluating...' : 'Evaluate Trade'}
                </button>
            </form>
        </div>
    );
};
