"""
Fixtures, scope, and parametrization.
"""
import pytest


# ── Simple fixture ───────────────────────────────────────────────────────────
@pytest.fixture
def empty_cart():
    return Cart()


@pytest.fixture
def stocked_cart(empty_cart):
    empty_cart.add(Item("book", 10.00))
    empty_cart.add(Item("pen", 2.00))
    return empty_cart


def test_empty_cart_has_no_items(empty_cart):
    assert empty_cart.count() == 0


def test_stocked_cart_totals(stocked_cart):
    assert stocked_cart.total() == 12.00


# ── Scope: session-scoped expensive resource ─────────────────────────────────
@pytest.fixture(scope="session")
def loaded_rules():
    """Parse a heavy rules file exactly once per test session."""
    return load_pricing_rules("rules.yaml")


# ── Parametrized fixture ─────────────────────────────────────────────────────
@pytest.fixture(params=["USD", "EUR", "GBP"])
def currency(request):
    return request.param


def test_total_renders_with_symbol(currency, stocked_cart):
    text = stocked_cart.render_total(currency)
    assert text.startswith(("$", "€", "£"))


# ── Stubs ────────────────────────────────────────────────────────────────────
class Item:
    def __init__(self, name, price):
        self.name, self.price = name, price


class Cart:
    def __init__(self):
        self._items = []

    def add(self, item):
        self._items.append(item)

    def count(self):
        return len(self._items)

    def total(self):
        return sum(i.price for i in self._items)

    def render_total(self, ccy):
        sym = {"USD": "$", "EUR": "€", "GBP": "£"}[ccy]
        return f"{sym}{self.total():.2f}"


def load_pricing_rules(path):
    return {"default_tax": 0.08}
