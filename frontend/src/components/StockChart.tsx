import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { StockData } from '@/lib/api';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StockChartProps {
    data: StockData | null;
    loading: boolean;
}

export const StockChart: React.FC<StockChartProps> = ({ data, loading }) => {
    if (loading) {
        return (
            <div className="w-full h-[400px] flex items-center justify-center bg-white/[0.02] backdrop-blur-xl border border-white/[0.08] rounded-2xl">
                <div className="flex flex-col items-center gap-4">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
                    <p className="text-white/60">Loading stock data...</p>
                </div>
            </div>
        );
    }

    if (!data) {
        return (
            <div className="w-full h-[400px] flex items-center justify-center bg-white/[0.02] backdrop-blur-xl border border-white/[0.08] rounded-2xl">
                <p className="text-white/40">Enter a stock symbol to view chart</p>
            </div>
        );
    }

    const chartData = data.historical_data.map(d => ({
        date: new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        Price: d.price,
        MA5: d.ma5,
        MA20: d.ma20,
    }));

    const predictionColor = data.prediction === 'Bullish' ? 'text-green-400' : 'text-red-400';
    const PredictionIcon = data.prediction === 'Bullish' ? TrendingUp : TrendingDown;

    return (
        <div className="w-full bg-white/[0.02] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-2xl font-bold text-white">{data.symbol}</h3>
                    <p className="text-white/60 text-sm">Current Price: <span className="text-white font-semibold">${data.current_price.toFixed(2)}</span></p>
                </div>
                <div className={`flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] border border-white/[0.1] ${predictionColor}`}>
                    <PredictionIcon className="h-5 w-5" />
                    <span className="font-semibold">{data.prediction}</span>
                </div>
            </div>

            {/* Chart */}
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis
                        dataKey="date"
                        stroke="rgba(255,255,255,0.5)"
                        style={{ fontSize: '12px' }}
                    />
                    <YAxis
                        stroke="rgba(255,255,255,0.5)"
                        style={{ fontSize: '12px' }}
                        domain={['auto', 'auto']}
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: 'rgba(0,0,0,0.9)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '8px',
                            color: 'white'
                        }}
                    />
                    <Legend
                        wrapperStyle={{ color: 'white' }}
                    />
                    <Line
                        type="monotone"
                        dataKey="Price"
                        stroke="#8b5cf6"
                        strokeWidth={2}
                        dot={false}
                    />
                    <Line
                        type="monotone"
                        dataKey="MA5"
                        stroke="#10b981"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        dot={false}
                    />
                    <Line
                        type="monotone"
                        dataKey="MA20"
                        stroke="#f59e0b"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        dot={false}
                    />
                </LineChart>
            </ResponsiveContainer>

            {/* Indicators */}
            <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="bg-white/[0.03] border border-white/[0.08] rounded-lg p-4">
                    <p className="text-white/60 text-sm mb-1">MA5</p>
                    <p className="text-green-400 text-xl font-semibold">${data.ma5.toFixed(2)}</p>
                </div>
                <div className="bg-white/[0.03] border border-white/[0.08] rounded-lg p-4">
                    <p className="text-white/60 text-sm mb-1">MA20</p>
                    <p className="text-amber-400 text-xl font-semibold">${data.ma20.toFixed(2)}</p>
                </div>
            </div>
        </div>
    );
};
