"""
Unit tests for RuleEngine to verify business logic.
Run with: pytest test_rule_engine.py -v
"""
from models import TradingContext, RuleConfig, TradeAction, UserLevel
from rule_engine import RuleEngine


def test_vip_fee_discount():
    """Test that VIP users get 50% fee discount"""
    config = RuleConfig()
    engine = RuleEngine(config)
    
    # VIP user
    vip_fee = engine.calculate_fee(10000, "VIP")
    # Base fee: 10000 * 0.003 = 30, with 50% discount = 15
    assert vip_fee == 15.0, f"Expected 15.0, got {vip_fee}"
    
    # Normal user
    normal_fee = engine.calculate_fee(10000, "Normal")
    # Base fee: 10000 * 0.003 = 30, no discount
    assert normal_fee == 30.0, f"Expected 30.0, got {normal_fee}"
    
    print("✓ VIP discount test passed")


def test_stop_loss_trigger():
    """Test that stop loss triggers at -5% drawdown"""
    config = RuleConfig()
    engine = RuleEngine(config)
    
    context = TradingContext(
        user_level=UserLevel.NORMAL,
        stock_symbol="TEST",
        current_price=95.0,  # -5% from entry
        entry_price=100.0,
        account_balance=10000.0,
        trade_amount=1000.0
    )
    
    decision = engine.evaluate(context)
    assert decision.action == TradeAction.SELL, f"Expected SELL, got {decision.action}"
    assert "Stop Loss" in decision.reason
    
    print("✓ Stop loss test passed")


def test_position_limit():
    """Test that position limit rejects trades > 20% of account"""
    config = RuleConfig()
    engine = RuleEngine(config)
    
    context = TradingContext(
        user_level=UserLevel.NORMAL,
        stock_symbol="TEST",
        current_price=150.0,
        entry_price=None,  # No position yet
        account_balance=10000.0,
        trade_amount=2500.0  # 25% of account
    )
    
    decision = engine.evaluate(context)
    assert decision.action == TradeAction.REJECT, f"Expected REJECT, got {decision.action}"
    assert "Position Limit" in decision.reason
    
    print("✓ Position limit test passed")


def test_normal_trade():
    """Test that valid trades are approved"""
    config = RuleConfig()
    engine = RuleEngine(config)
    
    context = TradingContext(
        user_level=UserLevel.VIP,
        stock_symbol="TEST",
        current_price=150.0,
        entry_price=145.0,  # +3.4% profit
        account_balance=10000.0,
        trade_amount=1000.0  # 10% of account
    )
    
    decision = engine.evaluate(context)
    assert decision.action == TradeAction.BUY, f"Expected BUY, got {decision.action}"
    assert "risk checks passed" in decision.reason.lower()
    
    print("✓ Normal trade test passed")


if __name__ == "__main__":
    print("\nRunning RuleEngine unit tests...\n")
    test_vip_fee_discount()
    test_stop_loss_trigger()
    test_position_limit()
    test_normal_trade()
    print("\n✅ All tests passed!\n")
