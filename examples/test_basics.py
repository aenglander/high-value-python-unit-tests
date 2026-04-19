"""
High-value PyTest examples — basics.
Run with: pytest -q examples/test_basics.py
"""
import pytest


# ── Arrange-Act-Assert, one behavior per test ────────────────────────────────
def test_empty_cart_total_is_zero():
    # Arrange
    cart = Cart()
    # Act
    total = cart.total()
    # Assert
    assert total == 0


def test_cart_totals_items_with_tax():
    cart = Cart(tax_rate=0.1)
    cart.add(Item("book", price=10.00))
    cart.add(Item("pen", price=2.00))

    assert cart.total() == 13.20


# ── Behavior-focused naming ──────────────────────────────────────────────────
def test_negative_quantity_raises():
    cart = Cart()
    with pytest.raises(ValueError, match="quantity must be positive"):
        cart.add(Item("book", price=10.00), quantity=-1)


# ── Floats: use approx ───────────────────────────────────────────────────────
def test_discount_applies_to_total():
    cart = Cart()
    cart.add(Item("book", price=19.99))
    cart.apply_discount(0.15)

    assert cart.total() == pytest.approx(16.9915, rel=1e-4)


# ── Parametrize over edge cases ──────────────────────────────────────────────
@pytest.mark.parametrize(
    "email, valid",
    [
        ("a@b.co", True),
        ("first.last@example.com", True),
        ("no-at-sign.com", False),
        ("", False),
        ("user@", False),
        ("@domain.com", False),
    ],
)
def test_email_validation(email, valid):
    assert is_valid_email(email) is valid


# ── Stubs so the file is self-contained for demo ─────────────────────────────
class Item:
    def __init__(self, name, price):
        self.name, self.price = name, price


class Cart:
    def __init__(self, tax_rate=0.0):
        self._items = []
        self._tax_rate = tax_rate
        self._discount = 0.0

    def add(self, item, quantity=1):
        if quantity <= 0:
            raise ValueError("quantity must be positive")
        self._items.extend([item] * quantity)

    def apply_discount(self, pct):
        self._discount = pct

    def total(self):
        subtotal = sum(i.price for i in self._items)
        subtotal *= (1 - self._discount)
        return round(subtotal * (1 + self._tax_rate), 4)


def is_valid_email(s):
    if not s or "@" not in s:
        return False
    local, _, domain = s.partition("@")
    return bool(local) and "." in domain
