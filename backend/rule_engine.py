from typing import Dict, Optional
from models import TradingContext, RuleConfig, Decision, TradeAction


class RuleEngine:
    """
    Core business rule engine for trading decisions.
    Handles fee calculation with discounts and risk control validation.
    """
    
    def __init__(self, config: RuleConfig):
        """Initialize rule engine with configuration"""
        self.config = config
    
    def calculate_fee(self, trade_amount: float, user_level: str) -> float:
        """
        Calculate transaction fee with user-level discount.
        
        Args:
            trade_amount: Transaction amount
            user_level: User membership level (VIP/Normal)
        
        Returns:
            Final fee after discount
        """
        base_fee = trade_amount * self.config.base_fee_rate
        discount_rate = self.config.fee_discount.get(user_level, 0.0)
        final_fee = base_fee * (1 - discount_rate)
        return round(final_fee, 2)
    
    def check_risk(self, context: TradingContext) -> tuple[bool, Optional[str], Optional[float]]:
        """
        Check risk control rules.
        
        Args:
            context: Trading context with prices and amounts
        
        Returns:
            Tuple of (risk_triggered, reason, metric_value)
        """
        # Check stop loss (if entry price exists)
        if context.entry_price is not None:
            drawdown = (context.current_price - context.entry_price) / context.entry_price
            max_drawdown = -self.config.risk_control["max_drawdown_rate"]
            
            if drawdown <= max_drawdown:
                return (
                    True,
                    f"Triggered Stop Loss ({drawdown*100:.2f}% loss exceeds limit)",
                    drawdown
                )
        
        # Check position limit
        position_pct = context.trade_amount / context.account_balance
        max_position = self.config.risk_control["max_position_rate"]
        
        if position_pct > max_position:
            return (
                True,
                f"Position Limit Exceeded ({position_pct*100:.1f}% > {max_position*100:.1f}% limit)",
                position_pct
            )
        
        return (False, None, None)
    
    def evaluate(self, context: TradingContext) -> Decision:
        """
        Main evaluation method - orchestrates all rule checks.
        
        Args:
            context: Trading request context
        
        Returns:
            Decision object with action and reasoning
        """
        # Calculate fee
        estimated_fee = self.calculate_fee(context.trade_amount, context.user_level.value)
        
        # Initialize decision metrics
        drawdown_pct = None
        position_pct = context.trade_amount / context.account_balance
        
        # Check risk controls
        risk_triggered, risk_reason, risk_metric = self.check_risk(context)
        
        if risk_triggered:
            # Determine action based on risk type
            if "Stop Loss" in risk_reason:
                action = TradeAction.SELL
                drawdown_pct = risk_metric
            else:  # Position limit
                action = TradeAction.REJECT
            
            return Decision(
                action=action,
                reason=risk_reason,
                estimated_fee=estimated_fee,
                drawdown_pct=drawdown_pct,
                position_pct=position_pct
            )
        
        # No risk triggered - allow trade
        user_discount = self.config.fee_discount.get(context.user_level.value, 0.0)
        discount_msg = f" (VIP {user_discount*100:.0f}% discount applied)" if user_discount > 0 else ""
        
        return Decision(
            action=TradeAction.BUY,
            reason=f"All risk checks passed. Transaction fee: ${estimated_fee:.2f}{discount_msg}",
            estimated_fee=estimated_fee,
            drawdown_pct=drawdown_pct,
            position_pct=position_pct
        )
