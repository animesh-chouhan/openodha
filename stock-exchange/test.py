import unittest
import sys
from io import StringIO
import itertools

# Import from engines
from engine_fifo import Order as OptimizedOrder, OrderBook as OptimizedOrderBook
from engine_naive import Order as NaiveOrder, OrderBook as NaiveOrderBook


class TestOptimizedEngine(unittest.TestCase):

    def setUp(self):
        self.book = OptimizedOrderBook()
        # Reset class-level counters for predictable IDs
        OptimizedOrder._ids = itertools.count(1)
        OptimizedOrderBook._ids = itertools.count(1)

    def test_simple_trade(self):
        self.book.place_order(OptimizedOrder(side="buy", price=100, quantity=10))
        self.book.place_order(OptimizedOrder(side="sell", price=100, quantity=10))
        self.assertEqual(len(self.book.trades), 1)
        trade = list(self.book.trades.values())[0]
        self.assertEqual(trade.price, 100)
        self.assertEqual(trade.volume, 10)
        self.assertEqual(len(self.book.buys), 0)
        self.assertEqual(len(self.book.sells), 0)

    def test_partial_fill(self):
        buy_order = OptimizedOrder(side="buy", price=100, quantity=10)
        self.book.place_order(buy_order)
        sell_order = OptimizedOrder(side="sell", price=100, quantity=5)
        self.book.place_order(sell_order)

        self.assertEqual(len(self.book.trades), 1)
        trade = list(self.book.trades.values())[0]
        self.assertEqual(trade.price, 100)
        self.assertEqual(trade.volume, 5)

        self.assertEqual(buy_order.remaining, 5)
        self.assertEqual(sell_order.remaining, 0)

        self.assertEqual(len(self.book.buys), 1)  # a partially filled buy order remains
        self.assertEqual(len(self.book.sells), 0)

    def test_no_trade(self):
        self.book.place_order(OptimizedOrder(side="buy", price=99, quantity=10))
        self.book.place_order(OptimizedOrder(side="sell", price=100, quantity=10))
        self.assertEqual(len(self.book.trades), 0)
        self.assertEqual(len(self.book.buys), 1)
        self.assertEqual(len(self.book.sells), 1)

    def test_cancel_order(self):
        order = OptimizedOrder("buy", 100, 10)
        self.book.place_order(order)
        self.assertEqual(len(self.book.buys), 1)
        self.book.cancel_order(order.id)
        self.assertTrue(order.cancelled)
        self.assertEqual(order.remaining, 0)

        # The order is not removed from the heap immediately, but cleaned up on next match
        self.book.clean_heap_top(self.book.buys)
        self.assertEqual(len(self.book.buys), 0)


class TestNaiveEngine(unittest.TestCase):

    def setUp(self):
        self.book = NaiveOrderBook()
        # Reset class-level counters for predictable IDs
        NaiveOrder._ids = itertools.count(1)

        # Redirect stdout to suppress print statements from naive engine
        self.held_stdout = sys.stdout
        sys.stdout = StringIO()

    def tearDown(self):
        # Restore stdout
        sys.stdout = self.held_stdout

    def test_simple_trade(self):
        self.book.place_order(NaiveOrder(side="buy", price=100, quantity=10))
        self.book.place_order(NaiveOrder(side="sell", price=100, quantity=10))
        self.assertEqual(len(self.book.trades), 1)
        trade = self.book.trades[0]
        self.assertEqual(trade.price, 100)
        self.assertEqual(trade.volume, 10)
        self.assertEqual(len(self.book.buys), 0)
        self.assertEqual(len(self.book.sells), 0)

    def test_partial_fill(self):
        buy_order = NaiveOrder(side="buy", price=100, quantity=10)
        self.book.place_order(buy_order)
        sell_order = NaiveOrder(side="sell", price=100, quantity=5)
        self.book.place_order(sell_order)

        self.assertEqual(len(self.book.trades), 1)
        trade = self.book.trades[0]
        self.assertEqual(trade.price, 100)
        self.assertEqual(trade.volume, 5)

        self.assertEqual(buy_order.remaining, 5)
        self.assertTrue(sell_order.is_filled)

        self.assertEqual(len(self.book.buys), 1)
        self.assertEqual(len(self.book.sells), 0)

    def test_no_trade(self):
        self.book.place_order(NaiveOrder(side="buy", price=99, quantity=10))
        self.book.place_order(NaiveOrder(side="sell", price=100, quantity=10))
        self.assertEqual(len(self.book.trades), 0)
        self.assertEqual(len(self.book.buys), 1)
        self.assertEqual(len(self.book.sells), 1)


if __name__ == "__main__":
    unittest.main()
