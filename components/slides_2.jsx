// Slides 17–30: markers, mocking section (the deep dive), determinism

function S17_Markers() {
  return (
    <Slide label="Markers">
      <SlideMeta num={17} total={TOTAL_SLIDES} chapter="Fixtures & parametrize" />
      <Frame>
        <h1 className="title title-sm">Markers organize the suite.</h1>
        <div className="two-col" style={{marginTop: 20}}>
          <div className="col">
            <CodeHeader tag="tests" kind="good" title="Tag tests by kind" />
            <Code>{`@pytest.mark.slow
def test_full_report_generation(): ...

@pytest.mark.integration
def test_real_stripe_webhook(): ...

@pytest.mark.skip(reason="flaky on macOS CI")
def test_file_watcher(): ...

@pytest.mark.xfail(strict=True)
def test_known_bug_tracked_in_1234(): ...`}</Code>
          </div>
          <div className="col">
            <CodeHeader tag="CLI" kind="good" title="Run the right slice" />
            <Code light>{`# Fast feedback loop — unit only
$ pytest -m "not slow and not integration"

# Full suite on CI
$ pytest

# Pre-merge — include integration
$ pytest -m "not slow"

# Just one module, last failed
$ pytest tests/test_orders.py --lf`}</Code>
          </div>
        </div>
        <Footnote>Register custom markers in <code className="inline">pyproject.toml</code> so typos become warnings.</Footnote>
      </Frame>
    </Slide>
  );
}

// ── Chapter divider: Mocking ─────────────────────────────────────────────
function S18_MockingChapter() {
  return (
    <Slide label="Chapter: Mocking" className="chapter">
      <SlideMeta num={18} total={TOTAL_SLIDES} chapter="Part two" />
      <Frame>
        <div className="chapter-num">PART TWO · MOCKING & PATCHING</div>
        <h1 className="title title-lg" style={{color: 'var(--bg)'}}>Mocking protects boundaries,<br/>not logic.</h1>
        <div style={{fontSize: 36, color: '#9ea4b0', maxWidth: 1400, marginTop: 40, lineHeight: 1.3}}>
          Mock the network, the clock, the payment gateway — the things you don't own. Never mock the thing under test.
        </div>
      </Frame>
    </Slide>
  );
}

function S19_PatchWhereUsed() {
  return (
    <Slide label="Patch where used">
      <SlideMeta num={19} total={TOTAL_SLIDES} chapter="Mocking" />
      <Frame>
        <h1 className="title title-sm">Patch where the object is <em>used</em>,<br/>not where it's defined.</h1>
        <div className="diff" style={{marginTop: 20}}>
          <div className="col">
            <CodeHeader tag="Wrong" kind="bad" title="Patched — but orders.py already imported the real one" />
            <Code>{`# myapp/orders.py
from myapp.services.email import send

def place_order(...):
    ...
    send(to=user.email, template="receipt")

# test
with patch("myapp.services.email.send") as m:
    orders.place_order(...)       # ← sends a REAL email`}</Code>
          </div>
          <div className="col">
            <CodeHeader tag="Right" kind="good" title="Patch the name that orders.py bound" />
            <Code>{`# test
with patch("myapp.orders.send") as m:
    orders.place_order(...)
    m.assert_called_once()`}</Code>
            <div style={{marginTop: 24, fontSize: 26, color: 'var(--muted)', lineHeight: 1.4}}>
              The rule: patch the <em>attribute on the module that looked it up</em>. <code className="inline">from X import Y</code> creates a new local name — patch <em>that</em> name.
            </div>
          </div>
        </div>
      </Frame>
    </Slide>
  );
}

function S20_FakesOverMocks() {
  return (
    <Slide label="Fakes over mocks">
      <SlideMeta num={20} total={TOTAL_SLIDES} chapter="Mocking" />
      <Frame>
        <h1 className="title title-sm">Prefer fakes over mocks when you can.</h1>
        <div className="diff" style={{marginTop: 20}}>
          <div className="col">
            <CodeHeader tag="Mock" kind="bad" title="Brittle — encodes the call, not the behavior" />
            <Code>{`def test_session_expires():
    clock = MagicMock()
    clock.now.side_effect = [1000, 1001, 1062]
    session = Session(clock=clock, ttl=60)

    session.touch()
    assert session.is_expired()
    # Fails if Session calls clock.now()
    # a different number of times.`}</Code>
          </div>
          <div className="col">
            <CodeHeader tag="Fake" kind="good" title="Small real implementation — behaves like the thing" />
            <Code>{`class FakeClock:
    def __init__(self, now): self._now = now
    def now(self):           return self._now
    def advance(self, secs): self._now += secs

def test_session_expires():
    clock = FakeClock(now=1000)
    session = Session(clock=clock, ttl=60)
    clock.advance(61)
    assert session.is_expired()`}</Code>
          </div>
        </div>
        <Footnote>A ten-line fake is usually clearer than five MagicMock setups — and survives refactors.</Footnote>
      </Frame>
    </Slide>
  );
}

function S21_MockReturnNotCallGraph() {
  return (
    <Slide label="Mock return values">
      <SlideMeta num={21} total={TOTAL_SLIDES} chapter="Mocking" />
      <Frame>
        <h1 className="title title-sm">Mock return values, not call graphs.</h1>
        <div className="diff" style={{marginTop: 20}}>
          <div className="col">
            <CodeHeader tag="Over-specified" kind="bad" title="Passes for the wrong reasons" />
            <Code>{`def test_places_order(mock_payments):
    orders.place_order(user_id=1, sku="X")

    mock_payments.charge.assert_called_once()
    mock_payments.charge.assert_called_with(
        user_id=1, amount=10, currency="USD",
        idempotency_key=ANY, metadata={"sku": "X"},
    )
    # Breaks when we add a correct new kwarg.`}</Code>
          </div>
          <div className="col">
            <CodeHeader tag="Intent-focused" kind="good" title="Assert what matters for the behavior" />
            <Code>{`def test_successful_order_charges_card(mock_payments):
    mock_payments.charge.return_value = ok()

    order = orders.place_order(user_id=1, sku="X")

    assert order.status == "paid"
    assert mock_payments.charge.called
    # The call shape is an implementation detail.`}</Code>
          </div>
        </div>
        <Footnote>If changing an irrelevant kwarg breaks the test, the test is testing the mock.</Footnote>
      </Frame>
    </Slide>
  );
}

function S22_AntiPatternMockingSUT() {
  return (
    <Slide label="Anti-pattern: mocking the SUT">
      <SlideMeta num={22} total={TOTAL_SLIDES} chapter="Mocking" />
      <Frame>
        <h1 className="title title-sm">Never mock the thing you're testing.</h1>
        <div className="two-col" style={{marginTop: 20}}>
          <div className="col">
            <CodeHeader tag="Always passes" kind="bad" title="This proves nothing about place_order" />
            <Code>{`def test_place_order():
    with patch(
        "myapp.orders.place_order",
        return_value={"id": 1, "status": "paid"},
    ):
        result = orders.place_order(user_id=1, sku="X")

    assert result["status"] == "paid"
    # We tested our own mock.`}</Code>
          </div>
          <div className="col" style={{justifyContent: 'center'}}>
            <div className="callout bad">
              <span className="label">Smell</span>
              If the unit under test is in the patch target path, stop.
            </div>
            <div style={{marginTop: 30, fontSize: 30, color: 'var(--ink-2)', lineHeight: 1.35}}>
              AI-generated tests fall into this <em>constantly</em> — the fastest path to a green test is to patch the thing being tested. Review every AI test for this pattern before merging.
            </div>
          </div>
        </div>
      </Frame>
    </Slide>
  );
}

function S23_FixturesForMocks() {
  return (
    <Slide label="Fixture-based mocks">
      <SlideMeta num={23} total={TOTAL_SLIDES} chapter="Mocking" />
      <Frame>
        <h1 className="title title-sm">Fixtures make mocks reusable.</h1>
        <div className="two-col" style={{marginTop: 20}}>
          <div className="col">
            <CodeHeader tag="tests/conftest.py" kind="good" title="Define the mock once" />
            <Code>{`@pytest.fixture
def mock_payments():
    with patch(
        "myapp.orders.payments",
        autospec=True,
    ) as m:
        m.charge.return_value = {
            "status": "ok", "id": "ch_123",
        }
        yield m`}</Code>
          </div>
          <div className="col">
            <CodeHeader tag="tests/test_orders.py" kind="good" title="Opt in per test" />
            <Code>{`def test_success_charges_card(mock_payments):
    orders.place_order(user_id=1, sku="X")
    mock_payments.charge.assert_called_once()

def test_decline_raises(mock_payments):
    mock_payments.charge.side_effect = CardDeclined()
    with pytest.raises(OrderFailed):
        orders.place_order(user_id=1, sku="X")`}</Code>
          </div>
        </div>
        <Footnote>Reusable patches keep test code short and — more importantly — consistent across the suite.</Footnote>
      </Frame>
    </Slide>
  );
}

function S24_Autouse() {
  return (
    <Slide label="autouse=True">
      <SlideMeta num={24} total={TOTAL_SLIDES} chapter="Mocking" />
      <Frame>
        <h1 className="title title-sm"><code className="inline">autouse=True</code> patches the whole module for free.</h1>
        <div className="two-col" style={{marginTop: 20}}>
          <div className="col">
            <CodeHeader tag="conftest.py" kind="good" title="Every test inherits the patch" />
            <Code>{`# Applied to every test in this directory.
@pytest.fixture(autouse=True)
def _no_real_network(monkeypatch):
    monkeypatch.setattr(
        "myapp.http.request",
        _fail_on_real_http,
    )

@pytest.fixture(autouse=True)
def _frozen_clock(monkeypatch):
    clock = FakeClock(now=1_700_000_000)
    monkeypatch.setattr("myapp.time.now", clock.now)`}</Code>
          </div>
          <div className="col" style={{justifyContent: 'center'}}>
            <div style={{fontSize: 32, color: 'var(--ink-2)', lineHeight: 1.35}}>
              <strong>Why it matters:</strong>
              <ul className="clean" style={{marginTop: 20, fontSize: 30}}>
                <li>— Guarantees every test gets the safety rail, even tests you haven't written yet.</li>
                <li>— No "I forgot to pass the fixture" class of bug.</li>
                <li>— AI-generated tests get the protection automatically.</li>
              </ul>
              <div style={{marginTop: 30, fontSize: 26, color: 'var(--muted)'}}>
                Best targets: network, clock, randomness, filesystem writes, logging side-effects.
              </div>
            </div>
          </div>
        </div>
      </Frame>
    </Slide>
  );
}

function S25_AutouseTradeoffs() {
  return (
    <Slide label="autouse tradeoffs">
      <SlideMeta num={25} total={TOTAL_SLIDES} chapter="Mocking" />
      <Frame>
        <h1 className="title title-sm"><code className="inline">autouse</code> is powerful. Use it surgically.</h1>
        <div className="two-col" style={{marginTop: 20}}>
          <div className="col">
            <div className="callout good">
              <span className="label">Good uses</span>
              Blocking real network, freezing the clock, routing logs to a buffer, redirecting data dirs to <code className="inline">tmp_path</code>.
            </div>
            <div className="callout good" style={{marginTop: 24}}>
              <span className="label">The rule</span>
              <em>Ambient safety rails, not business logic.</em>
            </div>
          </div>
          <div className="col">
            <div className="callout bad">
              <span className="label">Bad uses</span>
              Pre-populating domain state. Auto-mocking business objects. Anything a reader would need to know about to understand a specific test.
            </div>
            <div className="callout bad" style={{marginTop: 24}}>
              <span className="label">Warning sign</span>
              A test passes, you delete the autouse fixture, and you can't tell why it now fails.
            </div>
          </div>
        </div>
      </Frame>
    </Slide>
  );
}

function S26_Autospec() {
  return (
    <Slide label="autospec">
      <SlideMeta num={26} total={TOTAL_SLIDES} chapter="Mocking" />
      <Frame>
        <h1 className="title title-sm">Spec your mocks or they'll lie to you.</h1>
        <div className="diff" style={{marginTop: 20}}>
          <div className="col">
            <CodeHeader tag="No spec" kind="bad" title="Typo-tolerant — in the worst way" />
            <Code>{`with patch("myapp.orders.payments") as m:
    m.chrage.return_value = ok()   # typo
    orders.place_order(...)
    m.chrage.assert_called_once()  # passes

# The real payments.charge is never called.
# The test is green. Production breaks.`}</Code>
          </div>
          <div className="col">
            <CodeHeader tag="autospec=True" kind="good" title="Signature-enforced mock" />
            <Code>{`with patch(
    "myapp.orders.payments", autospec=True,
) as m:
    m.chrage.return_value = ok()
    # AttributeError: Mock has no
    # attribute 'chrage'`}</Code>
            <div style={{marginTop: 24, fontSize: 26, color: 'var(--muted)'}}>
              <code className="inline">autospec=True</code> mirrors the real object's attributes and signatures. The mock can't drift from the real API.
            </div>
          </div>
        </div>
      </Frame>
    </Slide>
  );
}

function S27_Determinism() {
  return (
    <Slide label="Determinism">
      <SlideMeta num={27} total={TOTAL_SLIDES} chapter="Determinism" />
      <Frame>
        <h1 className="title title-sm">Deterministic tests don't flake.</h1>
        <div style={{fontSize: 40, color: 'var(--muted)', marginTop: 10, maxWidth: 1500, lineHeight: 1.3}}>
          A flaky test trains your team — and your AI assistant — to ignore failures. That's worse than no test at all.
        </div>
        <div className="three-col" style={{marginTop: 60, flex: 'none'}}>
          <div className="col">
            <div className="pill bad">Time</div>
            <div style={{marginTop: 18, fontSize: 28, color: 'var(--ink-2)'}}>Freeze it. Inject a clock.</div>
          </div>
          <div className="col">
            <div className="pill bad">Randomness</div>
            <div style={{marginTop: 18, fontSize: 28, color: 'var(--ink-2)'}}>Seed it. Or inject the random source.</div>
          </div>
          <div className="col">
            <div className="pill bad">I/O</div>
            <div style={{marginTop: 18, fontSize: 28, color: 'var(--ink-2)'}}>Isolate via <code className="inline">tmp_path</code>. Never touch real files.</div>
          </div>
        </div>
      </Frame>
    </Slide>
  );
}

function S28_FreezeTime() {
  return (
    <Slide label="Freeze time & randomness">
      <SlideMeta num={28} total={TOTAL_SLIDES} chapter="Determinism" />
      <Frame>
        <h1 className="title title-sm">Freeze time, freeze randomness.</h1>
        <div className="two-col" style={{marginTop: 20}}>
          <div className="col">
            <CodeHeader tag="Time" kind="good" title="freezegun, or inject a clock" />
            <Code>{`from freezegun import freeze_time

@freeze_time("2025-01-15 09:00:00")
def test_expiry_24h_later():
    token = mint_token(ttl_hours=24)
    assert token.expires_at == datetime(
        2025, 1, 16, 9, 0, 0
    )`}</Code>
          </div>
          <div className="col">
            <CodeHeader tag="Randomness" kind="good" title="Seed in an autouse fixture" />
            <Code>{`@pytest.fixture(autouse=True)
def _seed_random():
    random.seed(0)
    # numpy, torch, etc. too if you use them.

def test_shuffle_deterministic():
    deck = list(range(5))
    random.shuffle(deck)
    assert deck == [2, 1, 0, 4, 3]`}</Code>
          </div>
        </div>
      </Frame>
    </Slide>
  );
}

function S29_TmpPath() {
  return (
    <Slide label="tmp_path">
      <SlideMeta num={29} total={TOTAL_SLIDES} chapter="Determinism" />
      <Frame>
        <h1 className="title title-sm">Isolate the filesystem with <code className="inline">tmp_path</code>.</h1>
        <div className="two-col" style={{marginTop: 20}}>
          <div className="col">
            <CodeHeader tag="Dangerous" kind="bad" title="State leaks between runs, between developers" />
            <Code>{`def test_report_written():
    generate_report("/tmp/report.csv")
    assert os.path.exists("/tmp/report.csv")
    # Survives the test. Pollutes the next run.
    # Different on CI than local.`}</Code>
          </div>
          <div className="col">
            <CodeHeader tag="Isolated" kind="good" title="Per-test temp dir, auto-cleaned" />
            <Code>{`def test_report_written(tmp_path):
    out = tmp_path / "report.csv"
    generate_report(out)

    assert out.exists()
    assert "total" in out.read_text()`}</Code>
          </div>
        </div>
        <Footnote><code className="inline">tmp_path</code> and <code className="inline">monkeypatch</code> are built-in fixtures — no import, just ask.</Footnote>
      </Frame>
    </Slide>
  );
}

function S30_FastTestsGetRun() {
  return (
    <Slide label="Fast tests get run">
      <SlideMeta num={30} total={TOTAL_SLIDES} chapter="Determinism" />
      <Frame>
        <div className="eyebrow">Observation</div>
        <h1 className="title">Fast tests get run.<br/>Slow tests get skipped.</h1>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 120, marginTop: 40}}>
          <div className="stat">
            <div className="n">&lt; 5s</div>
            <div className="t">Feedback loop while coding. Tests run on save.</div>
          </div>
          <div className="stat">
            <div className="n" style={{color: 'var(--muted)'}}>~30s</div>
            <div className="t">Run before committing. Sometimes.</div>
          </div>
          <div className="stat">
            <div className="n" style={{color: 'var(--bad)'}}>&gt; 2m</div>
            <div className="t">"I'll let CI run it." Eventually: "CI was red? Didn't notice."</div>
          </div>
        </div>
        <Footnote>Split slow integration tests behind a marker. Keep the default <code className="inline">pytest</code> invocation under 10 seconds for as long as you can.</Footnote>
      </Frame>
    </Slide>
  );
}

Object.assign(window, {
  S17_Markers, S18_MockingChapter, S19_PatchWhereUsed, S20_FakesOverMocks, S21_MockReturnNotCallGraph,
  S22_AntiPatternMockingSUT, S23_FixturesForMocks, S24_Autouse, S25_AutouseTradeoffs, S26_Autospec,
  S27_Determinism, S28_FreezeTime, S29_TmpPath, S30_FastTestsGetRun,
});
