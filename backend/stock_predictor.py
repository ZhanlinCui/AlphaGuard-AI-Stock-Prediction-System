import yfinance as yf
import pandas as pd
import numpy as np
from typing import List, Dict
from datetime import datetime, timedelta


class StockPredictor:
    """
    Stock data fetcher and simple moving average predictor.
    """
    
    def __init__(self, use_mock_data: bool = False):
        """
        Initialize predictor.
        
        Args:
            use_mock_data: If True, generate mock data instead of fetching real data
        """
        self.use_mock_data = use_mock_data
    
    def get_stock_data(self, symbol: str, days: int = 100) -> Dict:
        """
        Fetch stock data and generate prediction.
        
        Args:
            symbol: Stock ticker symbol
            days: Number of historical days to fetch
        
        Returns:
            Dictionary with stock data, MA values, and prediction
        """
        if self.use_mock_data:
            return self._generate_mock_data(symbol, days)
        
        try:
            # Fetch real data using yfinance
            ticker = yf.Ticker(symbol)
            end_date = datetime.now()
            start_date = end_date - timedelta(days=days)
            
            hist = ticker.history(start=start_date, end=end_date)
            
            if hist.empty:
                raise ValueError(f"No data found for symbol {symbol}")
            
            return self._process_data(symbol, hist)
        
        except Exception as e:
            print(f"Error fetching real data for {symbol}: {e}")
            print("Falling back to mock data...")
            return self._generate_mock_data(symbol, days)
    
    def _process_data(self, symbol: str, hist: pd.DataFrame) -> Dict:
        """Process historical data and calculate indicators"""
        # Calculate moving averages
        hist['MA5'] = hist['Close'].rolling(window=5).mean()
        hist['MA20'] = hist['Close'].rolling(window=20).mean()
        
        # Get latest values
        latest = hist.iloc[-1]
        current_price = float(latest['Close'])
        ma5 = float(latest['MA5'])
        ma20 = float(latest['MA20'])
        
        # Generate prediction based on MA crossover
        prediction = "Bullish" if ma5 > ma20 else "Bearish"
        
        # Format historical data for charting
        historical_data = []
        for idx, row in hist.tail(60).iterrows():  # Last 60 days for chart
            historical_data.append({
                "date": idx.strftime("%Y-%m-%d"),
                "price": round(float(row['Close']), 2),
                "ma5": round(float(row['MA5']), 2) if not pd.isna(row['MA5']) else None,
                "ma20": round(float(row['MA20']), 2) if not pd.isna(row['MA20']) else None,
                "volume": int(row['Volume'])
            })
        
        return {
            "symbol": symbol,
            "current_price": round(current_price, 2),
            "ma5": round(ma5, 2),
            "ma20": round(ma20, 2),
            "prediction": prediction,
            "historical_data": historical_data
        }
    
    def _generate_mock_data(self, symbol: str, days: int) -> Dict:
        """Generate mock stock data for testing"""
        np.random.seed(hash(symbol) % 2**32)  # Consistent data for same symbol
        
        # Generate price series with trend + noise
        base_price = 100 + (hash(symbol) % 200)
        prices = []
        current_price = base_price
        
        for i in range(days):
            # Random walk with slight upward bias
            change = np.random.randn() * 2 + 0.1
            current_price = max(current_price + change, 10)  # Don't go below 10
            prices.append(current_price)
        
        # Create DataFrame
        dates = pd.date_range(end=datetime.now(), periods=days, freq='D')
        df = pd.DataFrame({
            'Close': prices,
            'Volume': np.random.randint(1000000, 10000000, days)
        }, index=dates)
        
        return self._process_data(symbol, df)
