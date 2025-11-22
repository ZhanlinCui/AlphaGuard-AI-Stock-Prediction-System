import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface SentimentBadgeProps {
    score: number;
    summary: string;
}

export const SentimentBadge: React.FC<SentimentBadgeProps> = ({ score, summary }) => {
    const getSentimentColor = () => {
        if (score < 40) return {
            bg: 'bg-red-500/20',
            border: 'border-red-500/50',
            text: 'text-red-400',
            Icon: TrendingDown,
            label: '悲观'
        };
        if (score > 60) return {
            bg: 'bg-green-500/20',
            border: 'border-green-500/50',
            text: 'text-green-400',
            Icon: TrendingUp,
            label: '乐观'
        };
        return {
            bg: 'bg-yellow-500/20',
            border: 'border-yellow-500/50',
            text: 'text-yellow-400',
            Icon: Minus,
            label: '中性'
        };
    };

    const sentiment = getSentimentColor();
    const Icon = sentiment.Icon;

    return (
        <div className={`inline-flex items-center gap-3 px-4 py-3 rounded-xl border ${sentiment.bg} ${sentiment.border}`}>
            <Icon className={`h-5 w-5 ${sentiment.text}`} />
            <div>
                <div className="flex items-center gap-2">
                    <span className={`font-semibold ${sentiment.text}`}>市场情绪</span>
                    <span className={`text-sm ${sentiment.text}`}>({sentiment.label})</span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                    <div className="flex-1">
                        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                            <div
                                className={`h-full ${sentiment.text.replace('text-', 'bg-')} transition-all duration-500`}
                                style={{ width: `${score}%` }}
                            />
                        </div>
                    </div>
                    <span className={`text-lg font-bold ${sentiment.text} font-mono`}>{score}</span>
                </div>
                <p className="text-white/60 text-xs mt-1">{summary}</p>
            </div>
        </div>
    );
};
