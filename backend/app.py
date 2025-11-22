from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from models import (
    TradingContext, RuleConfig, Decision, StockData,
    AIConfigRequest, AIConfigResponse, SentimentRequest, 
    SentimentResponse, ReportRequest, ReportResponse
)
from rule_engine import RuleEngine
from stock_predictor import StockPredictor
from ai_service import AIService
import uvicorn

# Initialize FastAPI app
app = FastAPI(
    title="AlphaGuard API",
    description="Stock prediction and risk control decision engine",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize components
default_config = RuleConfig()
rule_engine = RuleEngine(default_config)
stock_predictor = StockPredictor(use_mock_data=False)

# Initialize AI Service with Zhipu AI
AI_API_KEY = "cdfce1d9a9254c5da844bae42527c803.fGaphE0jbPvcK3Gt"
ai_service = AIService(api_key=AI_API_KEY)


@app.get("/")
async def root():
    """API health check"""
    return {
        "service": "AlphaGuard API",
        "status": "running",
        "version": "1.0.0"
    }


@app.get("/api/stock/{symbol}", response_model=StockData)
async def get_stock_data(symbol: str):
    """
    Get stock data with prediction.
    
    Args:
        symbol: Stock ticker symbol (e.g., AAPL, TSLA)
    
    Returns:
        Stock data with historical prices, MA indicators, and prediction
    """
    try:
        data = stock_predictor.get_stock_data(symbol.upper())
        return StockData(**data)
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error fetching stock data: {str(e)}")


@app.post("/api/evaluate", response_model=Decision)
async def evaluate_trade(context: TradingContext):
    """
    Evaluate trading decision using rule engine.
    
    Args:
        context: Trading context with user level, prices, and amounts
    
    Returns:
        Decision with recommended action and reasoning
    """
    try:
        decision = rule_engine.evaluate(context)
        return decision
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error evaluating trade: {str(e)}")


@app.post("/api/simulate")
async def simulate_trade(context: TradingContext):
    """
    Full trading simulation combining stock data and rule evaluation.
    
    Args:
        context: Trading context
    
    Returns:
        Combined stock data and decision
    """
    try:
        # Get stock data
        stock_data = stock_predictor.get_stock_data(context.stock_symbol.upper())
        
        # Update context with current price if not provided
        if context.current_price == 0:
            context.current_price = stock_data["current_price"]
        
        # Evaluate decision
        decision = rule_engine.evaluate(context)
        
        return {
            "stock_data": stock_data,
            "decision": decision,
            "timestamp": "2025-11-23T00:36:00Z"
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error in simulation: {str(e)}")


@app.get("/api/config")
async def get_config():
    """Get current rule engine configuration"""
    return default_config.model_dump()


@app.post("/api/config")
async def update_config(config: RuleConfig):
    """Update rule engine configuration"""
    global rule_engine
    rule_engine = RuleEngine(config)
    return {"status": "success", "message": "Configuration updated"}


# ============ AI Service Endpoints ============

@app.post("/api/ai/parse_rules", response_model=AIConfigResponse)
async def parse_rules(request: AIConfigRequest):
    """
    Parse natural language trading configuration using AI.
    
    Args:
        request: User's natural language input
    
    Returns:
        Parsed JSON configuration
    """
    try:
        config = ai_service.parse_user_config(request.user_input)
        return AIConfigResponse(config=config)
    except Exception as e:
        raise HTTPException(
            status_code=500, 
            detail=f"AI parsing failed: {str(e)}"
        )


@app.post("/api/ai/analyze_sentiment", response_model=SentimentResponse)
async def analyze_sentiment(request: SentimentRequest):
    """
    Analyze market sentiment from news headlines.
    
    Args:
        request: List of news headlines and optional symbol
    
    Returns:
        Sentiment score (0-100) and summary
    """
    try:
        # Use provided news or generate mock news
        news_list = request.news_list
        if not news_list and request.symbol:
            news_list = ai_service.mock_news_generator(request.symbol)
        elif not news_list:
            news_list = ai_service.mock_news_generator("MARKET")
        
        result = ai_service.analyze_sentiment(news_list)
        return SentimentResponse(**result)
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Sentiment analysis failed: {str(e)}"
        )


@app.post("/api/ai/generate_report", response_model=ReportResponse)
async def generate_report(request: ReportRequest):
    """
    Generate human-friendly trading report using AI.
    
    Args:
        request: Trading log with decision and metrics
    
    Returns:
        Professional Chinese report text
    """
    try:
        report = ai_service.generate_report(request.trade_log)
        return ReportResponse(report_text=report)
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Report generation failed: {str(e)}"
        )


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)
