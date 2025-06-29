import time
import random
import threading
from datetime import datetime, timedelta

import pandas as pd
import mplfinance as mpf
import matplotlib.pyplot as plt
from matplotlib.animation import FuncAnimation
from matplotlib.gridspec import GridSpec


from engine import Order, OrderBook

plt.rcParams.update(
    {
        "font.size": 14,  # Bigger text
        "font.weight": "bold",  # Bold text
        "axes.labelweight": "bold",  # Bold axis labels
        "axes.titlesize": 16,  # Bigger title
        "axes.titleweight": "bold",  # Bold title
        "legend.fontsize": 12,  # Legend font size
        "legend.title_fontsize": 14,  # If using legend titles
        "xtick.labelsize": 12,  # X-axis tick labels
        "ytick.labelsize": 12,  # Y-axis tick labels
    }
)


def get_candlestick_df(trades, interval_secs=5):
    if not trades:
        return pd.DataFrame()

    df = pd.DataFrame(
        [
            {
                "timestamp": datetime.fromtimestamp(t.timestamp),
                "price": t.price,
                "volume": t.volume,
            }
            for t in trades.values()
        ]
    )

    df.set_index("timestamp", inplace=True)

    ohlc = df["price"].resample(f"{interval_secs}s").ohlc()
    volume = df["volume"].resample(f"{interval_secs}s").sum()

    # Combine both
    ohlcv = pd.concat([ohlc, volume], axis=1)
    ohlcv.columns = ["open", "high", "low", "close", "volume"]
    return ohlcv.dropna()


book = OrderBook()
# fig, (ax1, ax2) = plt.subplots(
#     1, 2, figsize=(14, 6), gridspec_kw={"width_ratios": [1, 2]}
# )
fig = plt.figure(figsize=(14, 6))
gs = fig.add_gridspec(2, 3, height_ratios=[3, 1])  # share x for right panel

ax_book = fig.add_subplot(gs[1, 2])  # Left: Order Book
ax_price = fig.add_subplot(gs[0, :2])  # Right Top: Candlestick + SMA
ax_vol = fig.add_subplot(gs[1, :2], sharex=ax_price)  # Right Bottom: Volume
ax_price.get_xaxis().set_visible(False)


def update(frame):
    ax_book.clear()
    ax_price.clear()
    ax_vol.clear()

    order_book_depth = book.get_order_book_depth()
    buy_depth, sell_depth = order_book_depth["buy"], order_book_depth["sell"]
    all_prices = sorted(set(buy_depth) | set(sell_depth))
    if not all_prices or not book.trades:
        return

    # Order book
    last_trade_price = book.last_trading_price
    buy_volumes = [buy_depth[p] for p in all_prices]
    sell_volumes = [sell_depth[p] for p in all_prices]

    ax_book.bar(all_prices, buy_volumes, width=0.9, color="green", label="Buy")
    ax_book.bar(all_prices, sell_volumes, width=0.9, color="red", label="Sell")
    ax_book.axvline(
        last_trade_price,
        color="blue",
        linestyle="--",
        linewidth=1.5,
        label=f"Last @ {last_trade_price:.2f}",
    )

    # Center x-axis around LTP
    spread = 10  # show +/- 5 price units
    ax_book.set_xlim(last_trade_price - spread, last_trade_price + spread)

    ax_book.set_title("Live Order Book")
    ax_book.set_xlabel("Price")
    ax_book.set_ylabel("Volume")
    ax_book.legend(loc="upper right")
    ax_book.grid(True)

    # -- CANDLESTICK (right) --
    ohlc_df = get_candlestick_df(book.trades, interval_secs=3)
    if ohlc_df.empty:
        return

    smas = (3, 5)

    low = ohlc_df["low"].min()
    high = ohlc_df["high"].max()
    padding = (high - low) * 0.2
    # Plot using mplfinance into ax2
    mpf.plot(
        ohlc_df[-60:],  # last 45 candles
        type="candle",
        style="yahoo",
        show_nontrading=True,
        mav=smas,
        ax=ax_price,  # upper right: price + SMA
        volume=ax_vol,  # lower right: volume
        tight_layout=True,
        warn_too_much_data=1000,
        ylim=(low - padding, high + padding),
    )

    ax_price.yaxis.set_label_position("left")
    ax_price.yaxis.tick_left()

    ax_price.set_title("LTP Candlestick Chart")
    # Extract SMA lines (they're added *after* candlesticks, in order)
    sma_lines = ax_price.lines[-len(smas) :]  # last N lines are the SMAs
    sma_labels = [f"SMA({s})" for s in smas]

    # Add legend using actual line handles and labels
    ax_price.legend(sma_lines, sma_labels, loc="upper right")

    # LTP line overlay
    # ltp_times = [datetime.fromtimestamp(t.timestamp) for t in book.trades]
    # ltp_prices = [t.price for t in book.trades]

    # ax2.plot(
    #     ltp_times,
    #     ltp_prices,
    #     color="black",
    #     linewidth=1.2,
    #     alpha=0.7,
    #     label="LTP Curve",
    # )
    # ax2.legend()


def generate_random_order():
    side = random.choice(["buy", "sell"])
    ltp = book.last_trading_price or 90
    # Add price skew: buyers mostly place lower, sellers higher
    if side == "buy":
        price = int(random.gauss(ltp - 5, 10))  # e.g., ~5 below LTP
    else:
        price = int(random.gauss(ltp + 5, 10))  # e.g., ~5 above LTP

    # Clip price within bounds
    # price = max(1, min(price, ltp + 20))

    # Size distribution: more small orders, few big ones
    quantity = int(random.expovariate(1 / 10)) + 1
    quantity = min(quantity, 100)
    return Order(side, price, quantity)


def run_simulation(book):
    while True:
        order = generate_random_order()
        book.place_order(order)
        time.sleep(0.1)


threading.Thread(target=run_simulation, args=(book,), daemon=True).start()

ani = FuncAnimation(fig, update, interval=200)
plt.show()
