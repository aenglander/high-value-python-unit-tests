"""
Mocking patterns — good, bad, and fixture-based.
"""
from unittest.mock import MagicMock, patch
import pytest

from myapp import orders
from myapp.services import email, payments


# ── ANTI-PATTERN: mocking what you're testing ────────────────────────────────
def test_bad_mocking_the_unit_under_test():
    # This proves nothing about place_order — it tests our mock.
    with patch("myapp.orders.place_order", return_value={"id": 1}):
        assert orders.place_order(user_id=1, sku="X") == {"id": 1}


# ── GOOD: patch where the object is USED, not where it's defined ─────────────
def test_place_order_sends_receipt_email():
    # email.send is defined in myapp.services.email, but orders.py does
    #     from myapp.services.email import send
    # so we patch the name in myapp.orders — the module that looked it up.
    with patch("myapp.orders.send") as send:
        orders.place_order(user_id=1, sku="BOOK-42")
        send.assert_called_once()
        assert send.call_args.kwargs["template"] == "receipt"


# ── GOOD: mock the boundary, test real logic ─────────────────────────────────
def test_order_total_includes_shipping():
    # No patching — this is pure logic, don't mock it.
    order = orders.Order(items=[orders.Line("BOOK-42", qty=2, price=10)])
    assert order.total(shipping=5) == 25


# ── Fixture-based reusable patches ───────────────────────────────────────────
@pytest.fixture
def mock_payments():
    """Inject a fake payment gateway for any test that asks for it."""
    with patch("myapp.orders.payments", autospec=True) as m:
        m.charge.return_value = {"status": "ok", "id": "ch_123"}
        yield m


def test_successful_order_charges_card(mock_payments):
    orders.place_order(user_id=1, sku="BOOK-42")
    mock_payments.charge.assert_called_once()


def test_failed_charge_raises(mock_payments):
    mock_payments.charge.side_effect = payments.CardDeclined()
    with pytest.raises(orders.OrderFailed):
        orders.place_order(user_id=1, sku="BOOK-42")


# ── autouse=True: silence noisy side effects across the whole module ─────────
@pytest.fixture(autouse=True)
def _no_real_emails(monkeypatch):
    """Every test in this file gets a fake email.send — no opt-in required."""
    monkeypatch.setattr("myapp.orders.send", MagicMock(name="email.send"))


# ── Prefer fakes over mocks when the interface is small ──────────────────────
class FakeClock:
    def __init__(self, now):
        self._now = now
    def now(self):
        return self._now
    def advance(self, seconds):
        self._now += seconds


def test_session_expires_after_ttl():
    clock = FakeClock(now=1000)
    session = orders.Session(clock=clock, ttl=60)
    clock.advance(61)
    assert session.is_expired()
