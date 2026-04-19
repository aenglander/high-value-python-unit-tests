// Slides 1–16: intro, principles, PyTest basics, fixtures & parametrize
const TOTAL_SLIDES = 44;

function S01_Title() {
  return (
    <Slide label="Title" className="hero">
      <div className="frame" style={{justifyContent: 'space-between'}}>
        <div>
          <div className="tag">Talk · 60 min · Python + PyTest</div>
          <h1>High-Value Python<br/>Unit Tests</h1>
          <div style={{fontSize: 44, color: 'var(--muted)', marginTop: 48, maxWidth: 1400, lineHeight: 1.25}}>
            Writing tests that keep AI tools from breaking your code.
          </div>
        </div>
        <div className="meta">
          <span>PYTEST · MOCKING · AI-SAFE TESTING</span>
          <span>01 / {String(TOTAL_SLIDES).padStart(2,'0')}</span>
        </div>
      </div>
    </Slide>
  );
}

function S02_TwoJobs() {
  return (
    <Slide label="Two jobs">
      <SlideMeta num={2} total={TOTAL_SLIDES} chapter="Why tests now" />
      <Frame>
        <div className="eyebrow">The premise</div>
        <h1 className="title">Tests do two jobs now.</h1>
        <div className="two-col" style={{marginTop: 40}}>
          <div className="col">
            <div className="pill">Engineering job</div>
            <div style={{fontSize: 40, marginTop: 24, lineHeight: 1.3, color: 'var(--ink-2)'}}>
              Catch regressions, enable refactoring, document behavior, ship with confidence.
            </div>
          </div>
          <div className="col">
            <div className="pill">AI-safety job</div>
            <div style={{fontSize: 40, marginTop: 24, lineHeight: 1.3, color: 'var(--ink-2)'}}>
              Stop AI tools from silently changing what your code does — even when the diff looks fine.
            </div>
          </div>
        </div>
        <Footnote>The same tests protect humans and AI agents. Don't build two suites.</Footnote>
      </Frame>
    </Slide>
  );
}

function S03_CoverageNotGoal() {
  return (
    <Slide label="Coverage isn't the goal">
      <SlideMeta num={3} total={TOTAL_SLIDES} chapter="Why tests now" />
      <Frame>
        <div className="eyebrow">Mental model</div>
        <h1 className="title">Coverage is not the goal.<br/>Behavior protection is.</h1>
        <div className="two-col" style={{marginTop: 20}}>
          <div className="col">
            <div className="callout bad">
              <span className="label">Coverage thinking</span>
              "We hit 92% of lines. Ship it."<br/>
              Measures what executed, not what matters.
            </div>
          </div>
          <div className="col">
            <div className="callout good">
              <span className="label">Behavior thinking</span>
              "If this contract breaks, a test fails."<br/>
              Measures what's protected.
            </div>
          </div>
        </div>
        <Footnote>100% coverage with shallow tests is a false sense of safety — for humans AND for AI diffs.</Footnote>
      </Frame>
    </Slide>
  );
}

function S04_FiveProperties() {
  const props = [
    {n: "01", t: "Focused", d: "Exercises one behavior. If it fails, you know what broke."},
    {n: "02", t: "Deterministic", d: "Same inputs, same result. No time, randomness, or network."},
    {n: "03", t: "Readable", d: "The test reads like a spec. The failure message explains itself."},
    {n: "04", t: "Fast", d: "Runs in milliseconds. Fast suites get run; slow ones get skipped."},
    {n: "05", t: "Behavior-bound", d: "Asserts observable outcomes, not implementation details."},
  ];
  return (
    <Slide label="Five properties">
      <SlideMeta num={4} total={TOTAL_SLIDES} chapter="Why tests now" />
      <Frame>
        <div className="eyebrow">Working definition</div>
        <h1 className="title">A high-value test has five properties.</h1>
        <div className="prop-grid">
          {props.map(p => (
            <div key={p.n} className="prop">
              <div className="n">{p.n}</div>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </div>
          ))}
        </div>
        <Footnote>Miss any of these and the test starts costing more than it protects.</Footnote>
      </Frame>
    </Slide>
  );
}

function S05_LowValueWorse() {
  return (
    <Slide label="Low-value tests">
      <SlideMeta num={5} total={TOTAL_SLIDES} chapter="Why tests now" />
      <Frame>
        <div className="eyebrow">The bar works both ways</div>
        <h1 className="title">Low-value tests are worse<br/>than no tests.</h1>
        <div className="compare" style={{marginTop: 30}}>
          <div className="col-h bad">Low-value</div>
          <div className="col-h good">High-value</div>
          <div className="cell bad-side">Re-asserts the implementation — breaks on any refactor.</div>
          <div className="cell">Asserts the contract — survives refactors.</div>
          <div className="cell bad-side">Flakes on CI, gets re-run, eventually gets ignored.</div>
          <div className="cell">Deterministic. A red light means something red happened.</div>
          <div className="cell bad-side">Tests that the mock was called a certain way.</div>
          <div className="cell">Tests that the right side effect occurred.</div>
          <div className="cell bad-side">Trains the team (and AI) to ignore failures.</div>
          <div className="cell">Failures are always actionable.</div>
        </div>
      </Frame>
    </Slide>
  );
}

function S06_PyTestEnabler() {
  return (
    <Slide label="PyTest is the enabler">
      <SlideMeta num={6} total={TOTAL_SLIDES} chapter="PyTest as a tool" />
      <Frame>
        <div className="eyebrow">Tooling</div>
        <h1 className="title">PyTest is the enabler,<br/>not the headline.</h1>
        <div style={{fontSize: 40, color: 'var(--muted)', maxWidth: 1400, lineHeight: 1.3, marginTop: 10}}>
          The goal is high-value tests. PyTest just removes the friction — less ceremony, better failures, fewer reasons to skip writing a test.
        </div>
        <div className="three-col" style={{marginTop: 60, flex: 'none'}}>
          <div className="col">
            <div className="pill">Plain assert</div>
            <div style={{marginTop: 20, fontSize: 28, color: 'var(--ink-2)'}}>No self.assertEqual zoo. Just Python.</div>
          </div>
          <div className="col">
            <div className="pill">Fixtures</div>
            <div style={{marginTop: 20, fontSize: 28, color: 'var(--ink-2)'}}>Setup as arguments, not inheritance.</div>
          </div>
          <div className="col">
            <div className="pill">Parametrize</div>
            <div style={{marginTop: 20, fontSize: 28, color: 'var(--ink-2)'}}>One test, many cases, clear failures.</div>
          </div>
        </div>
      </Frame>
    </Slide>
  );
}

function S07_AssertBeatsUnittest() {
  return (
    <Slide label="Plain assert">
      <SlideMeta num={7} total={TOTAL_SLIDES} chapter="PyTest as a tool" />
      <Frame>
        <h1 className="title title-sm">Plain <code className="inline">assert</code> beats unittest noise.</h1>
        <div className="diff" style={{marginTop: 20}}>
          <div className="col">
            <CodeHeader tag="Before" kind="bad" title="unittest — ceremony everywhere" />
            <Code>{`class TestCart(unittest.TestCase):
    def test_totals(self):
        cart = Cart()
        cart.add(Item("book", 10))
        cart.add(Item("pen", 2))
        self.assertEqual(cart.total(), 12)
        self.assertEqual(cart.count(), 2)
        self.assertTrue(cart.is_populated())`}</Code>
          </div>
          <div className="col">
            <CodeHeader tag="After" kind="good" title="pytest — just Python" />
            <Code>{`def test_cart_totals():
    cart = Cart()
    cart.add(Item("book", 10))
    cart.add(Item("pen", 2))

    assert cart.total() == 12
    assert cart.count() == 2
    assert cart.is_populated()`}</Code>
          </div>
        </div>
        <Footnote>PyTest rewrites `assert` to give rich diffs on failure — no helper method needed.</Footnote>
      </Frame>
    </Slide>
  );
}

function S08_NameTheBehavior() {
  return (
    <Slide label="Name the behavior">
      <SlideMeta num={8} total={TOTAL_SLIDES} chapter="PyTest as a tool" />
      <Frame>
        <h1 className="title title-sm">A test's name should describe the behavior.</h1>
        <div className="diff" style={{marginTop: 20}}>
          <div className="col">
            <CodeHeader tag="Low signal" kind="bad" title="What does this test even mean?" />
            <Code>{`def test_cart_1():
    ...

def test_add_works():
    ...

def test_total():
    ...`}</Code>
          </div>
          <div className="col">
            <CodeHeader tag="High signal" kind="good" title="Failure output reads as a spec" />
            <Code>{`def test_empty_cart_total_is_zero():
    ...

def test_cart_totals_items_with_tax():
    ...

def test_negative_quantity_raises():
    ...`}</Code>
          </div>
        </div>
        <Footnote>When CI fails, the test name is the headline. Make it say something.</Footnote>
      </Frame>
    </Slide>
  );
}

function S09_AAA() {
  return (
    <Slide label="Arrange-Act-Assert">
      <SlideMeta num={9} total={TOTAL_SLIDES} chapter="PyTest as a tool" />
      <Frame>
        <h1 className="title title-sm">Arrange-Act-Assert keeps tests readable.</h1>
        <div className="two-col" style={{marginTop: 20}}>
          <div className="col">
            <CodeHeader tag="Structure" kind="good" title="Three blocks, in order" />
            <Code>{`def test_discount_applies_to_total():
    # Arrange
    cart = Cart()
    cart.add(Item("book", price=19.99))

    # Act
    cart.apply_discount(0.15)

    # Assert
    assert cart.total() == pytest.approx(16.99, rel=1e-3)`}</Code>
          </div>
          <div className="col" style={{justifyContent: 'center'}}>
            <div style={{fontSize: 36, lineHeight: 1.35, color: 'var(--ink-2)'}}>
              <div style={{marginBottom: 20}}><strong>Arrange</strong> — build the world the test needs.</div>
              <div style={{marginBottom: 20}}><strong>Act</strong> — exactly one thing you're measuring.</div>
              <div><strong>Assert</strong> — observable outcome, not internal state.</div>
              <div style={{marginTop: 40, fontSize: 28, color: 'var(--muted)'}}>If you can't separate these cleanly, the test is trying to do too much.</div>
            </div>
          </div>
        </div>
      </Frame>
    </Slide>
  );
}

function S10_OneBehavior() {
  return (
    <Slide label="One behavior">
      <SlideMeta num={10} total={TOTAL_SLIDES} chapter="PyTest as a tool" />
      <Frame>
        <h1 className="title title-sm">One behavior per test.</h1>
        <div className="diff" style={{marginTop: 20}}>
          <div className="col">
            <CodeHeader tag="Kitchen sink" kind="bad" title="What failed? You'll find out after fixing 2 others." />
            <Code>{`def test_cart_behavior():
    cart = Cart()
    assert cart.total() == 0
    cart.add(Item("book", 10))
    assert cart.total() == 10
    cart.apply_discount(0.5)
    assert cart.total() == 5
    cart.clear()
    assert cart.count() == 0`}</Code>
          </div>
          <div className="col">
            <CodeHeader tag="Focused" kind="good" title="Each failure points to one behavior" />
            <Code>{`def test_empty_cart_total_is_zero():
    assert Cart().total() == 0

def test_adding_item_increases_total():
    cart = Cart()
    cart.add(Item("book", 10))
    assert cart.total() == 10

def test_discount_halves_total():
    cart = make_cart_with_book()
    cart.apply_discount(0.5)
    assert cart.total() == 5`}</Code>
          </div>
        </div>
      </Frame>
    </Slide>
  );
}

function S11_TestTheContract() {
  return (
    <Slide label="Test the contract">
      <SlideMeta num={11} total={TOTAL_SLIDES} chapter="PyTest as a tool" />
      <Frame>
        <h1 className="title title-sm">Test the contract, not the implementation.</h1>
        <div className="diff" style={{marginTop: 20}}>
          <div className="col">
            <CodeHeader tag="Implementation-bound" kind="bad" title="Breaks on any refactor" />
            <Code>{`def test_cart_uses_list_internally():
    cart = Cart()
    cart.add(Item("book", 10))
    # Tests the data structure, not the behavior.
    assert isinstance(cart._items, list)
    assert cart._items[0].name == "book"
    assert cart._total_cache is None`}</Code>
          </div>
          <div className="col">
            <CodeHeader tag="Contract-bound" kind="good" title="Survives refactors; fails when behavior changes" />
            <Code>{`def test_added_item_appears_in_total():
    cart = Cart()
    cart.add(Item("book", price=10))

    # Observable outcome only.
    assert cart.total() == 10
    assert cart.count() == 1`}</Code>
          </div>
        </div>
        <Footnote>Rule of thumb: if you reach through `_private`, you're testing the implementation.</Footnote>
      </Frame>
    </Slide>
  );
}

function S12_Fixtures() {
  return (
    <Slide label="Fixtures">
      <SlideMeta num={12} total={TOTAL_SLIDES} chapter="Fixtures & parametrize" />
      <Frame>
        <h1 className="title title-sm">Fixtures replace setup boilerplate.</h1>
        <div className="two-col" style={{marginTop: 20}}>
          <div className="col">
            <CodeHeader tag="Define once" kind="good" title="Setup as a function that returns the thing" />
            <Code>{`@pytest.fixture
def empty_cart():
    return Cart()

@pytest.fixture
def stocked_cart(empty_cart):
    empty_cart.add(Item("book", 10))
    empty_cart.add(Item("pen", 2))
    return empty_cart`}</Code>
          </div>
          <div className="col">
            <CodeHeader tag="Use anywhere" kind="good" title="Just ask for it as an argument" />
            <Code>{`def test_empty_cart_has_no_items(empty_cart):
    assert empty_cart.count() == 0

def test_stocked_cart_totals(stocked_cart):
    assert stocked_cart.total() == 12

def test_can_clear_stocked_cart(stocked_cart):
    stocked_cart.clear()
    assert stocked_cart.count() == 0`}</Code>
          </div>
        </div>
        <Footnote>Fixtures compose — `stocked_cart` builds on `empty_cart` just by asking for it.</Footnote>
      </Frame>
    </Slide>
  );
}

function S13_FixtureScope() {
  return (
    <Slide label="Fixture scope">
      <SlideMeta num={13} total={TOTAL_SLIDES} chapter="Fixtures & parametrize" />
      <Frame>
        <h1 className="title title-sm">Fixture scope controls cost and isolation.</h1>
        <div className="three-col" style={{marginTop: 30}}>
          <div className="col">
            <CodeHeader tag="function" kind="neut" title="default" />
            <Code>{`@pytest.fixture
def cart():
    return Cart()`}</Code>
            <div style={{marginTop: 16, fontSize: 24, color: 'var(--muted)'}}>Fresh per test. Safest default.</div>
          </div>
          <div className="col">
            <CodeHeader tag="module" kind="neut" title="shared" />
            <Code>{`@pytest.fixture(scope="module")
def client():
    return ApiClient()`}</Code>
            <div style={{marginTop: 16, fontSize: 24, color: 'var(--muted)'}}>One per file. Fine for read-only resources.</div>
          </div>
          <div className="col">
            <CodeHeader tag="session" kind="neut" title="expensive" />
            <Code>{`@pytest.fixture(scope="session")
def rules():
    return load_pricing_rules(
        "rules.yaml"
    )`}</Code>
            <div style={{marginTop: 16, fontSize: 24, color: 'var(--muted)'}}>Once per run. For slow, immutable setup.</div>
          </div>
        </div>
        <Footnote>Default to function scope. Widen only when the fixture is expensive AND safe to share.</Footnote>
      </Frame>
    </Slide>
  );
}

function S14_Conftest() {
  return (
    <Slide label="conftest.py">
      <SlideMeta num={14} total={TOTAL_SLIDES} chapter="Fixtures & parametrize" />
      <Frame>
        <h1 className="title title-sm"><code className="inline">conftest.py</code> shares fixtures without imports.</h1>
        <div className="two-col" style={{marginTop: 20}}>
          <div className="col">
            <CodeHeader tag="tests/conftest.py" kind="good" title="Auto-discovered by every test below" />
            <Code>{`import pytest
from myapp import db

@pytest.fixture
def test_db():
    conn = db.connect(":memory:")
    db.migrate(conn)
    yield conn
    conn.close()`}</Code>
          </div>
          <div className="col">
            <CodeHeader tag="tests/test_orders.py" kind="good" title="No import needed" />
            <Code>{`def test_order_persists(test_db):
    save_order(test_db, order)
    assert fetch_order(test_db, id=1)

def test_duplicate_rejected(test_db):
    save_order(test_db, order)
    with pytest.raises(Duplicate):
        save_order(test_db, order)`}</Code>
          </div>
        </div>
        <Footnote>Nested conftest files scope fixtures to subdirectories — no magic globals.</Footnote>
      </Frame>
    </Slide>
  );
}

function S15_Parametrize() {
  return (
    <Slide label="Parametrize">
      <SlideMeta num={15} total={TOTAL_SLIDES} chapter="Fixtures & parametrize" />
      <Frame>
        <h1 className="title title-sm">Parametrize instead of copy-pasting tests.</h1>
        <div className="diff" style={{marginTop: 20}}>
          <div className="col">
            <CodeHeader tag="Copy-paste" kind="bad" title="Edge cases drift apart over time" />
            <Code>{`def test_email_ok_1():
    assert is_valid_email("a@b.co")

def test_email_ok_2():
    assert is_valid_email("first.last@x.io")

def test_email_bad_1():
    assert not is_valid_email("no-at")

def test_email_bad_2():
    assert not is_valid_email("")`}</Code>
          </div>
          <div className="col">
            <CodeHeader tag="Parametrized" kind="good" title="One test, six cases, one table to read" />
            <Code>{`@pytest.mark.parametrize("email, valid", [
    ("a@b.co",              True),
    ("first.last@x.io",     True),
    ("no-at-sign.com",      False),
    ("",                    False),
    ("user@",               False),
    ("@domain.com",         False),
])
def test_email_validation(email, valid):
    assert is_valid_email(email) is valid`}</Code>
          </div>
        </div>
        <Footnote>Each row is a named test in PyTest's output. Adding a case = adding a row.</Footnote>
      </Frame>
    </Slide>
  );
}

function S16_RaisesAndApprox() {
  return (
    <Slide label="raises & approx">
      <SlideMeta num={16} total={TOTAL_SLIDES} chapter="Fixtures & parametrize" />
      <Frame>
        <h1 className="title title-sm">Test failure contracts explicitly.</h1>
        <div className="two-col" style={{marginTop: 20}}>
          <div className="col">
            <CodeHeader tag="pytest.raises" kind="good" title="Assert the shape of the failure, not just that it failed" />
            <Code>{`def test_negative_quantity_raises():
    cart = Cart()
    with pytest.raises(ValueError, match="quantity must be"):
        cart.add(Item("book", 10), quantity=-1)`}</Code>
          </div>
          <div className="col">
            <CodeHeader tag="pytest.approx" kind="good" title="Float equality lies — use approx" />
            <Code>{`def test_discount_applies_to_total():
    cart = Cart()
    cart.add(Item("book", 19.99))
    cart.apply_discount(0.15)

    assert cart.total() == pytest.approx(16.99, rel=1e-3)`}</Code>
          </div>
        </div>
        <Footnote>AI especially likes to assert raw floats. `approx` stops those tests from flaking on one machine and not another.</Footnote>
      </Frame>
    </Slide>
  );
}

Object.assign(window, {
  TOTAL_SLIDES,
  S01_Title, S02_TwoJobs, S03_CoverageNotGoal, S04_FiveProperties, S05_LowValueWorse,
  S06_PyTestEnabler, S07_AssertBeatsUnittest, S08_NameTheBehavior, S09_AAA, S10_OneBehavior,
  S11_TestTheContract, S12_Fixtures, S13_FixtureScope, S14_Conftest, S15_Parametrize, S16_RaisesAndApprox,
});
