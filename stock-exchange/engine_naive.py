import itertools
from datetime import datetime


class Order:
    """Represents a single order in the order book."""

    _ids = itertools.count(1)

    def __init__(self, side, price, quantity):
        self.id = next(self._ids)
        self.timestamp = datetime.now()
        self.side = side  # "buy" or "sell"
        self.price = price
        self.quantity = quantity
        self.remaining = quantity

    def __repr__(self):
        return f"ORDER#{self.id} [{self.timestamp.strftime('%Y-%m-%d %H:%M:%S')}] {self.side.upper()}: {self.quantity} @ {self.price}"

    @property
    def is_filled(self):
        return self.remaining == 0


class Trade:
    """Represents a trade that has been executed."""

    _ids = itertools.count(1)

    def __init__(self, price, volume, buy_order_id, sell_order_id):
        self.id = next(self._ids)
        self.timestamp = datetime.now()
        self.price = price
        self.volume = volume
        self.buy_order_id = buy_order_id
        self.sell_order_id = sell_order_id

    def __repr__(self):
        return f"TRADE#{self.id} [{self.timestamp.strftime('%Y-%m-%d %H:%M:%S')}] {self.volume} @ {self.price}"


class OrderBook:
    """A naive order book that uses simple lists and sorting for matching."""

    def __init__(self):
        self.buys = []
        self.sells = []
        self.trades = []
        # A dictionary to access any order by its ID, for status checks.
        self.orders = {}

    def place_order(self, order: Order):
        """Places an order and triggers the matching process."""
        self.orders[order.id] = order

        if order.side == "buy":
            self.buys.append(order)
        else:  # 'sell'
            self.sells.append(order)

        print(f"Placed {order}")
        self._match_orders()

    def _match_orders(self):
        """
        A naive matching algorithm that sorts orders and matches them.
        This is inefficient because it re-sorts the lists on every match attempt.
        """
        # Sort buy orders from highest to lowest price (best for matching).
        self.buys.sort(key=lambda o: (-o.price, o.timestamp))
        # Sort sell orders from lowest to highest price (best for matching).
        self.sells.sort(key=lambda o: (o.price, o.timestamp))

        # Loop as long as there's a potential match.
        while self.buys and self.sells and self.buys[0].price >= self.sells[0].price:
            best_buy = self.buys[0]
            best_sell = self.sells[0]

            # Determine trade quantity and price
            trade_quantity = min(best_buy.remaining, best_sell.remaining)
            # The trade price is typically the price of the order that was on the book first (the sell order in this case).
            trade_price = best_sell.price

            # Create and record the trade
            trade = Trade(trade_price, trade_quantity, best_buy.id, best_sell.id)
            self.trades.append(trade)
            print(f"Executed {trade}")

            # Update the remaining quantities of the orders
            best_buy.remaining -= trade_quantity
            best_sell.remaining -= trade_quantity

            # Remove filled orders from the books
            if best_buy.is_filled:
                self.buys.pop(0)

            if best_sell.is_filled:
                self.sells.pop(0)

    def get_order_book_status(self):
        """Shows the current state of the order book."""
        print("### Order Book ###")
        print("SELLS:")
        if not self.sells:
            print("  (empty)")
        else:
            for order in sorted(self.sells, key=lambda o: (o.price, o.timestamp)):
                if not order.is_filled:
                    print(f"  {order.remaining} @ {order.price}")

        print("BUYS:")
        if not self.buys:
            print("  (empty)")
        else:
            for order in sorted(self.buys, key=lambda o: (-o.price, o.timestamp)):
                if not order.is_filled:
                    print(f"  {order.remaining} @ {order.price}")
        print("##################\n")


if __name__ == "__main__":
    # A simple demonstration of the naive engine
    book = OrderBook()

    # Add some orders
    book.place_order(Order(side="buy", price=100, quantity=10))
    book.get_order_book_status()

    book.place_order(Order(side="sell", price=102, quantity=5))
    book.get_order_book_status()

    book.place_order(Order(side="buy", price=101, quantity=8))
    book.get_order_book_status()

    # This order should trigger a trade
    print("### Placing an order that should trigger a trade ###")
    book.place_order(Order(side="sell", price=101, quantity=12))
    book.get_order_book_status()

    print("### Final Trades ###")
    for t in book.trades:
        print(t)
