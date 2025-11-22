import json
import random
from typing import List, Dict, Optional
from zhipuai import ZhipuAI


class AIService:
    """
    AI Service Module for AlphaGuard
    Integrates with Zhipu AI GLM-4.6 for intelligent features
    """
    
    def __init__(self, api_key: str, model: str = "glm-4-flash"):
        """
        Initialize AI Service with Zhipu AI client
        
        Args:
            api_key: Zhipu AI API key
            model: Model name (default: glm-4-flash for GLM-4.6)
        """
        self.client = ZhipuAI(api_key=api_key)
        self.model = model
        self.timeout = 10  # 10 seconds timeout
    
    def parse_user_config(self, user_input: str) -> Dict:
        """
        Parse natural language trading configuration.
        
        Args:
            user_input: Natural language description of trading rules
        
        Returns:
            Dictionary with parsed configuration fields
        """
        system_prompt = """你是一个JSON配置提取器。请从用户的自然语言中提取以下字段。
- user_level (String): 'VIP' or 'Normal'
- stop_loss_threshold (Float): 必须是负数 (例如 -0.05 代表下跌5%)
- discount_rate (Float): 0.0 到 1.0 之间
- position_limit (Float): 0.0 到 1.0 之间 (默认 0.2)

如果用户未提及某字段，使用 null。只返回纯 JSON，无 Markdown。"""
        
        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_input}
                ],
                temperature=0.1,  # Low temperature for consistent parsing
                max_tokens=500
            )
            
            content = response.choices[0].message.content.strip()
            
            # Remove markdown code blocks if present
            if content.startswith("```json"):
                content = content[7:]
            if content.startswith("```"):
                content = content[3:]
            if content.endswith("```"):
                content = content[:-3]
            content = content.strip()
            
            # Parse JSON
            config = json.loads(content)
            
            # Validate and set defaults
            return {
                "user_level": config.get("user_level"),
                "stop_loss_threshold": config.get("stop_loss_threshold"),
                "discount_rate": config.get("discount_rate"),
                "position_limit": config.get("position_limit")
            }
        
        except Exception as e:
            print(f"Error parsing user config: {e}")
            # Return default fallback config
            return {
                "user_level": None,
                "stop_loss_threshold": None,
                "discount_rate": None,
                "position_limit": None
            }
    
    def analyze_sentiment(self, news_list: List[str]) -> Dict:
        """
        Analyze market sentiment from news headlines.
        
        Args:
            news_list: List of news headlines
        
        Returns:
            Dictionary with score (0-100) and summary
        """
        system_prompt = """你是一个金融情绪分析师。根据提供的新闻标题列表，给出一个 0-100 的综合情绪打分。
0=极度恐慌，100=极度贪婪。
返回 JSON 格式：
{
    "score": int,
    "summary": "一句话理由 (不超过20字)"
}"""
        
        news_text = "\n".join([f"{i+1}. {news}" for i, news in enumerate(news_list)])
        
        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": f"分析以下新闻：\n{news_text}"}
                ],
                temperature=0.3,
                max_tokens=200
            )
            
            content = response.choices[0].message.content.strip()
            
            # Remove markdown if present
            if content.startswith("```json"):
                content = content[7:]
            if content.startswith("```"):
                content = content[3:]
            if content.endswith("```"):
                content = content[:-3]
            content = content.strip()
            
            result = json.loads(content)
            
            # Validate score range
            score = max(0, min(100, result.get("score", 50)))
            
            return {
                "score": score,
                "summary": result.get("summary", "市场情绪中性")
            }
        
        except Exception as e:
            print(f"Error analyzing sentiment: {e}")
            # Return neutral sentiment as fallback
            return {
                "score": 50,
                "summary": "数据分析失败，返回中性情绪"
            }
    
    def generate_report(self, trade_log: Dict) -> str:
        """
        Generate human-friendly trading report from logs.
        
        Args:
            trade_log: Dictionary containing trading decision and metrics
        
        Returns:
            Professional Chinese report text
        """
        system_prompt = """你是一个专业的投资顾问。根据传入的 JSON 交易日志，生成一段简短、专业、有人情味的复盘总结。
解释为什么做出了这个交易决策（买入/卖出/持有/拒绝）。
风格：专业、客观、简洁。不超过 100 字。"""
        
        log_text = json.dumps(trade_log, ensure_ascii=False, indent=2)
        
        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": f"请为以下交易日志生成复盘报告：\n{log_text}"}
                ],
                temperature=0.7,  # Higher temperature for more natural language
                max_tokens=300
            )
            
            report = response.choices[0].message.content.strip()
            
            # Remove quotes if wrapped
            if report.startswith('"') and report.endswith('"'):
                report = report[1:-1]
            
            return report
        
        except Exception as e:
            print(f"Error generating report: {e}")
            # Return basic fallback report
            action = trade_log.get("action", "HOLD")
            return f"系统执行了{action}操作。详细分析暂时无法生成，请稍后重试。"
    
    @staticmethod
    def mock_news_generator(symbol: str) -> List[str]:
        """
        Generate mock financial news for testing.
        
        Args:
            symbol: Stock ticker symbol
        
        Returns:
            List of 3-5 mock news headlines
        """
        news_templates = {
            "AAPL": [
                "苹果发布会缺乏新意，股价盘后下跌",
                "供应链显示 iPhone 15 销量不及预期",
                "分析师下调苹果目标价至150美元",
                "苹果服务业务增长超预期，提振投资者信心",
                "新款Mac芯片性能大幅提升，市场反应积极"
            ],
            "TSLA": [
                "特斯拉Q3交付量创历史新高",
                "马斯克宣布降价策略应对竞争压力",
                "特斯拉FSD订阅用户突破100万",
                "中国市场销量下滑引发投资者担忧",
                "特斯拉工厂扩建计划获得政府批准"
            ],
            "MSFT": [
                "微软云服务收入同比增长30%",
                "AI Copilot订阅用户快速增长",
                "反垄断调查对微软业务影响有限",
                "微软宣布大规模裁员引发市场关注",
                "Azure与AWS的竞争进入白热化阶段"
            ]
        }
        
        # Get news for symbol, or use generic news
        news_pool = news_templates.get(symbol.upper(), [
            f"{symbol}公司业绩超出市场预期",
            f"{symbol}面临行业监管压力",
            f"分析师维持{symbol}买入评级",
            f"{symbol}新产品发布会定于下周举行",
            f"机构投资者增持{symbol}股票"
        ])
        
        # Randomly select 3-5 news items
        num_news = random.randint(3, min(5, len(news_pool)))
        selected_news = random.sample(news_pool, num_news)
        
        return selected_news
