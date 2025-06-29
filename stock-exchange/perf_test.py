import time
import matplotlib.pyplot as plt
from random import randint, choice, uniform
from engine import Order, OrderBook


def time_each_call(func, repeat):
    durations = []
    for _ in range(repeat):
        start = time.perf_counter()
        func()
        end = time.perf_counter()
        durations.append((end - start) * 1000)  # milliseconds
    return durations


def benchmark_all(n=1000):
    book = OrderBook()
    ids = []

    results = {}

    # Benchmark placing orders
    def place_one():
        side = choice(["buy", "sell"])
        price = round(uniform(90, 110), 2)
        qty = randint(1, 100)
        order = Order(side, price, qty)
        book.place_order(order)
        ids.append(order.id)

    print("Benchmarking: place_order()...")
    results["Place Order"] = time_each_call(place_one, n)

    # Benchmark get_order_by_id
    def get_one():
        if ids:
            oid = choice(ids)
            _ = book.get_order_by_id(oid)

    print("Benchmarking: get_order_by_id()...")
    results["Get Order"] = time_each_call(get_one, n)

    # Benchmark cancel_order
    def cancel_one():
        if ids:
            oid = choice(ids)
            try:
                book.cancel_order(oid)
            except KeyError:
                pass

    print("Benchmarking: cancel_order()...")
    results["Cancel Order"] = time_each_call(cancel_one, n)

    # Benchmark update_order
    def update_one():
        if ids:
            oid = choice(ids)
            side = choice(["buy", "sell"])
            price = round(uniform(90, 110), 2)
            qty = randint(1, 100)
            try:
                book.update_order(oid, side, price, qty)
            except KeyError:
                pass

    print("Benchmarking: update_order()...")
    results["Update Order"] = time_each_call(update_one, n)

    # Benchmark get_order_book_depth
    print("Benchmarking: get_order_book_depth()...")
    results["Get Book Depth"] = time_each_call(book.get_order_book_depth, n)

    # Benchmark last_trading_price
    print("Benchmarking: last_trading_price...")
    results["Last Price"] = time_each_call(lambda: book.last_trading_price, n)

    return results


def plot_all_distributions(latency_dict):
    plt.figure(figsize=(12, 10))
    for i, (name, times) in enumerate(latency_dict.items(), 1):
        plt.subplot(3, 2, i)
        plt.hist(times, bins=50, color="mediumseagreen", edgecolor="black", alpha=0.75)
        plt.title(name)
        plt.xlabel("Time per call (ms)")
        plt.ylabel("Frequency")
        plt.grid(True, linestyle="--", alpha=0.3)

    plt.tight_layout()
    plt.suptitle("Latency Distribution for Order Book Operations", fontsize=16, y=1.02)
    plt.show()


if __name__ == "__main__":
    print("Running microbenchmarks...")
    latency_data = benchmark_all(n=1000)
    plot_all_distributions(latency_data)
