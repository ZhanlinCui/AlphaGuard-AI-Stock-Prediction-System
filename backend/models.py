from pydantic import BaseModel, Field
from typing import Dict, Optional, List
from enum import Enum


class UserLevel(str, Enum):
    VIP = "VIP"
    NORMAL = "Normal"


class TradeAction(str, Enum):
    BUY = "BUY"
    SELL = "SELL"
    HOLD = "HOLD"
    REJECT = "REJECT"


class TradingContext(BaseModel):
    """Trading request context"""
    user_level: UserLevel = Field(..., description="User membership level")
    stock_symbol: str = Field(..., description="Stock ticker symbol")
    current_price: float = Field(..., description="Current stock price")
    entry_price: Optional[float] = Field(None, description="Position entry price")
    account_balance: float = Field(..., description="Total account balance")
    trade_amount: float = Field(..., description="Proposed trade amount")


class RuleConfig(BaseModel):
    """Rule engine configuration"""
    fee_discount: Dict[str, float] = Field(
        default={"VIP": 0.5, "Normal": 0.0},
        description="Fee discount rates by user level"
    )
    base_fee_rate: float = Field(
        default=0.003,
        description="Base transaction fee rate (0.3%)"
    )
    risk_control: Dict[str, float] = Field(
        default={
            "max_drawdown_rate": 0.05,
            "max_position_rate": 0.20
        },
        description="Risk control parameters"
    )


class Decision(BaseModel):
    """Trading decision output"""
    action: TradeAction = Field(..., description="Recommended action")
    reason: str = Field(..., description="Decision reasoning")
    estimated_fee: float = Field(..., description="Calculated transaction fee")
    drawdown_pct: Optional[float] = Field(None, description="Current drawdown percentage")
    position_pct: Optional[float] = Field(None, description="Position size as % of account")


class StockData(BaseModel):
    """Stock data and prediction"""
    symbol: str
    current_price: float
    ma5: float
    ma20: float
    prediction: str  # "Bullish" or "Bearish"
    historical_data: list


# AI Service Models
class AIConfigRequest(BaseModel):
    """Natural language configuration input"""
    user_input: str = Field(..., description="Natural language trading configuration")


class AIConfigResponse(BaseModel):
    """Parsed configuration output"""
    config: Dict[str, Optional[any]] = Field(..., description="Parsed JSON configuration")


class SentimentRequest(BaseModel):
    """Sentiment analysis input"""
    news_list: List[str] = Field(..., description="List of news headlines")
    symbol: Optional[str] = Field(None, description="Stock symbol for context")


class SentimentResponse(BaseModel):
    """Sentiment analysis output"""
    score: int = Field(..., description="Sentiment score 0-100")
    summary: str = Field(..., description="Brief explanation")


class ReportRequest(BaseModel):
    """Trading report generation input"""
    trade_log: Dict = Field(..., description="Trading decision and metrics")


class ReportResponse(BaseModel):
    """Generated trading report"""
    report_text: str = Field(..., description="Human-friendly report")
