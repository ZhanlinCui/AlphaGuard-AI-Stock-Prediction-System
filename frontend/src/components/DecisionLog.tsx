import React from 'react';
import { Decision } from '@/lib/api';
import { AlertTriangle, CheckCircle, XCircle, AlertCircle, DollarSign, Sparkles } from 'lucide-react';

interface DecisionLogProps {
    decision: Decision | null;
    aiReport?: string | null;
}

export const DecisionLog: React.FC<DecisionLogProps> = ({ decision, aiReport }) => {
    if (!decision) {
        return (
            <div className="w-full bg-white/[0.02] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">
                <h2 className="text-xl font-bold text-white mb-4">Decision Log</h2>
                <p className="text-white/40 text-center py-8">No trading decision yet. Submit a configuration to see results.</p>
            </div>
        );
    }

    const getActionStyle = (action: string) => {
        switch (action) {
            case 'BUY':
                return {
                    bg: 'bg-green-500/10',
                    border: 'border-green-500/30',
                    text: 'text-green-400',
                    icon: <CheckCircle className="h-6 w-6" />,
                };
            case 'SELL':
                return {
                    bg: 'bg-red-500/10',
                    border: 'border-red-500/30',
                    text: 'text-red-400',
                    icon: <AlertTriangle className="h-6 w-6" />,
                };
            case 'REJECT':
                return {
                    bg: 'bg-yellow-500/10',
                    border: 'border-yellow-500/30',
                    text: 'text-yellow-400',
                    icon: <XCircle className="h-6 w-6" />,
                };
            default:
                return {
                    bg: 'bg-blue-500/10',
                    border: 'border-blue-500/30',
                    text: 'text-blue-400',
                    icon: <AlertCircle className="h-6 w-6" />,
                };
        }
    };

    const actionStyle = getActionStyle(decision.action);
    const isRiskTriggered = decision.action === 'SELL' || decision.action === 'REJECT';

    return (
        <div className="w-full bg-white/[0.02] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-indigo-400" />
                Decision Log
            </h2>

            {/* Action Banner */}
            <div className={`${actionStyle.bg} ${actionStyle.border} border rounded-xl p-6 mb-6`}>
                <div className="flex items-center gap-4">
                    <div className={actionStyle.text}>
                        {actionStyle.icon}
                    </div>
                    <div className="flex-1">
                        <h3 className={`text-2xl font-bold ${actionStyle.text}`}>
                            {decision.action}
                        </h3>
                        <p className="text-white/80 mt-2">{decision.reason}</p>
                    </div>
                </div>
            </div>

            {/* Risk Alert */}
            {isRiskTriggered && (
                <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4 mb-6">
                    <div className="flex items-start gap-3">
                        <AlertTriangle className="h-5 w-5 text-red-400 mt-0.5" />
                        <div>
                            <h4 className="text-red-400 font-semibold mb-1">Risk Control Triggered</h4>
                            <p className="text-white/70 text-sm">
                                {decision.action === 'SELL'
                                    ? 'Stop loss has been triggered. Consider selling to minimize losses.'
                                    : 'Position limit exceeded. Trade cannot proceed as configured.'}
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Transaction Fee */}
                <div className="bg-white/[0.03] border border-white/[0.08] rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                        <DollarSign className="h-4 w-4 text-indigo-400" />
                        <p className="text-white/60 text-sm">Transaction Fee</p>
                    </div>
                    <p className="text-white text-xl font-semibold">${decision.estimated_fee.toFixed(2)}</p>
                </div>

                {/* Drawdown */}
                {decision.drawdown_pct !== null && (
                    <div className="bg-white/[0.03] border border-white/[0.08] rounded-lg p-4">
                        <p className="text-white/60 text-sm mb-2">Current Drawdown</p>
                        <p className={`text-xl font-semibold ${decision.drawdown_pct < -0.03 ? 'text-red-400' : 'text-white'}`}>
                            {(decision.drawdown_pct * 100).toFixed(2)}%
                        </p>
                    </div>
                )}

                {/* Position Size */}
                {decision.position_pct !== null && (
                    <div className="bg-white/[0.03] border border-white/[0.08] rounded-lg p-4">
                        <p className="text-white/60 text-sm mb-2">Position Size</p>
                        <p className={`text-xl font-semibold ${decision.position_pct > 0.2 ? 'text-yellow-400' : 'text-white'}`}>
                            {(decision.position_pct * 100).toFixed(1)}%
                        </p>
                    </div>
                )}
            </div>

            {/* AI Advisor Report */}
            {aiReport && (
                <div className="mt-6 p-5 bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-xl">
                    <div className="flex items-center gap-2 mb-3">
                        <Sparkles className="h-5 w-5 text-purple-400" />
                        <h4 className="text-purple-400 font-semibold">AI 投资顾问分析</h4>
                    </div>
                    <p className="text-white/90 leading-relaxed">{aiReport}</p>
                </div>
            )}

            {/* Rule Engine Info */}
            <div className="mt-6 pt-6 border-white/[0.08]">
                <p className="text-white/40 text-xs">
                    Decision generated by AlphaGuard Rule Engine • {new Date().toLocaleString()}
                </p>
            </div>
        </div>
    );
};
