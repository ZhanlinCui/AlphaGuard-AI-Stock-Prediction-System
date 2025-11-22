import React, { useState } from 'react';
import { Sparkles, Loader2, CheckCircle } from 'lucide-react';
import { api } from '@/lib/api';

interface AIConfigPanelProps {
    onConfigGenerated: (config: {
        userLevel?: string;
        stopLossThreshold?: number;
        discountRate?: number;
        positionLimit?: number;
    }) => void;
}

export const AIConfigPanel: React.FC<AIConfigPanelProps> = ({ onConfigGenerated }) => {
    const [userInput, setUserInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = async () => {
        if (!userInput.trim()) {
            setError('请输入配置描述');
            return;
        }

        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const response = await api.parseNaturalLanguageConfig(userInput);
            setResult(response.config);
            onConfigGenerated({
                userLevel: response.config.user_level || undefined,
                stopLossThreshold: response.config.stop_loss_threshold || undefined,
                discountRate: response.config.discount_rate || undefined,
                positionLimit: response.config.position_limit || undefined,
            });
        } catch (err) {
            setError(err instanceof Error ? err.message : '生成配置失败');
        } finally {
            setLoading(false);
        }
    };

    const exampleInputs = [
        "我是VIP用户，如果亏损超过5%就止损，费率打8折",
        "激进策略，3个点止损，仓位不超过30%",
        "保守策略，Normal用户，亏损2%就走"
    ];

    return (
        <div className="w-full bg-white/[0.02] backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-purple-400" />
                AI 智能配置
            </h2>

            <p className="text-white/60 text-sm mb-4">
                用自然语言描述您的交易策略，AI将自动解析为配置参数
            </p>

            {/* Text Area */}
            <div className="mb-4">
                <textarea
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    placeholder="例如：我是VIP用户，如果亏损超过5%就止损，手续费打8折..."
                    className="w-full h-32 px-4 py-3 bg-white/[0.05] border border-white/[0.1] rounded-lg text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none transition"
                    disabled={loading}
                />
            </div>

            {/* Example Buttons */}
            <div className="mb-4">
                <p className="text-white/40 text-xs mb-2">快速示例：</p>
                <div className="flex gap-2 flex-wrap">
                    {exampleInputs.map((example, index) => (
                        <button
                            key={index}
                            onClick={() => setUserInput(example)}
                            disabled={loading}
                            className="text-xs px-3 py-1.5 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] rounded-full text-white/70 transition disabled:opacity-50"
                        >
                            {example.substring(0, 20)}...
                        </button>
                    ))}
                </div>
            </div>

            {/* Generate Button */}
            <button
                onClick={handleGenerate}
                disabled={loading || !userInput.trim()}
                className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-purple-500/30"
            >
                {loading ? (
                    <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        AI 解析中...
                    </>
                ) : (
                    <>
                        <Sparkles className="h-5 w-5" />
                        生成配置
                    </>
                )}
            </button>

            {/* Error Message */}
            {error && (
                <div className="mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                    <p className="text-red-400 text-sm">{error}</p>
                </div>
            )}

            {/* Result Display */}
            {result && (
                <div className="mt-4 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                    <div className="flex items-center gap-2 mb-3">
                        <CheckCircle className="h-5 w-5 text-green-400" />
                        <p className="text-green-400 font-semibold">配置已生成</p>
                    </div>
                    <div className="space-y-2">
                        {result.user_level && (
                            <div className="flex justify-between text-sm">
                                <span className="text-white/60">用户级别:</span>
                                <span className="text-white font-mono">{result.user_level}</span>
                            </div>
                        )}
                        {result.stop_loss_threshold && (
                            <div className="flex justify-between text-sm">
                                <span className="text-white/60">止损阈值:</span>
                                <span className="text-white font-mono">{(result.stop_loss_threshold * 100).toFixed(1)}%</span>
                            </div>
                        )}
                        {result.discount_rate !== null && result.discount_rate !== undefined && (
                            <div className="flex justify-between text-sm">
                                <span className="text-white/60">费率折扣:</span>
                                <span className="text-white font-mono">{(result.discount_rate * 100).toFixed(0)}% off</span>
                            </div>
                        )}
                        {result.position_limit && (
                            <div className="flex justify-between text-sm">
                                <span className="text-white/60">仓位限制:</span>
                                <span className="text-white font-mono">{(result.position_limit * 100).toFixed(0)}%</span>
                            </div>
                        )}
                    </div>
                    <p className="mt-3 text-white/40 text-xs">✨ 配置已自动应用到交易表单</p>
                </div>
            )}
        </div>
    );
};
