// Slides 31–44: AI safety, close

function S31_AIChapter() {
  return (
    <Slide label="Chapter: AI safety" className="chapter">
      <SlideMeta num={31} total={TOTAL_SLIDES} chapter="Part three" />
      <Frame>
        <div className="chapter-num">PART THREE · TESTS AS AI GUARDRAILS</div>
        <h1 className="title title-lg" style={{color: 'var(--bg)'}}>Tests are executable<br/>specifications.</h1>
        <div style={{fontSize: 36, color: '#9ea4b0', maxWidth: 1400, marginTop: 40, lineHeight: 1.3}}>
          A test tells humans what the code must do — and forces AI-generated changes to satisfy the same contract.
        </div>
      </Frame>
    </Slide>
  );
}

function S32_PlausibleNotCorrect() {
  return (
    <Slide label="Plausible ≠ correct">
      <SlideMeta num={32} total={TOTAL_SLIDES} chapter="AI safety" />
      <Frame>
        <h1 className="title title-sm">AI writes plausible code.<br/>Tests tell you if it's <em>correct</em>.</h1>
        <div className="diff" style={{marginTop: 20}}>
          <div className="col">
            <CodeHeader tag="Looks fine" kind="bad" title="Original" />
            <Code>{`def discount_price(price, pct):
    if pct < 0 or pct > 1:
        raise ValueError("bad pct")
    return round(price * (1 - pct), 2)`}</Code>
            <CodeHeader tag="AI refactor" kind="bad" title="Also looks fine — different behavior" />
            <Code>{`def discount_price(price, pct):
    # "cleaned up"
    return round(price * (1 - pct), 2)
    # Silently accepts pct=1.5
    # -> negative price`}</Code>
          </div>
          <div className="col" style={{justifyContent: 'center'}}>
            <div style={{fontSize: 36, lineHeight: 1.35, color: 'var(--ink-2)'}}>
              A reviewer skimming the diff sees "cleanup." A test for <code className="inline">pct &gt; 1</code> fails in red and the PR is stopped.
            </div>
            <div className="callout" style={{marginTop: 30}}>
              <span className="label">Contract test</span>
              <Code light>{`def test_rejects_pct_above_one():
    with pytest.raises(ValueError):
        discount_price(10, 1.5)`}</Code>
            </div>
          </div>
        </div>
      </Frame>
    </Slide>
  );
}

function S33_PromptWithBar() {
  return (
    <Slide label="Prompt the bar">
      <SlideMeta num={33} total={TOTAL_SLIDES} chapter="AI safety" />
      <Frame>
        <h1 className="title title-sm">The prompt should include the test bar.</h1>
        <div className="diff" style={{marginTop: 20}}>
          <div className="col">
            <CodeHeader tag="Weak prompt" kind="bad" title="You'll get tests. Not high-value ones." />
            <pre className="prompt">{`> Write tests for place_order.`}</pre>
            <div style={{marginTop: 16, fontSize: 26, color: 'var(--muted)'}}>
              Likely output: coverage-chasing tests, happy-path only, mocks the SUT.
            </div>
          </div>
          <div className="col">
            <CodeHeader tag="Strong prompt" kind="good" title="Sets the standard explicitly" />
            <pre className="prompt">{`> Write pytest tests for place_order.
>
> Rules:
>  - One behavior per test.
>  - Behavior-describing names
>    (test_<subject>_<expected>).
>  - Use fixtures from conftest.py
>    (mock_payments, mock_db).
>  - Patch where the name is USED.
>  - Cover: happy path, card declined,
>    out-of-stock, duplicate idempotency key.
>  - No assertions on call signatures
>    unless the argument is part of
>    the contract.`}</pre>
          </div>
        </div>
      </Frame>
    </Slide>
  );
}

function S34_TestFirst() {
  return (
    <Slide label="Test first, then code">
      <SlideMeta num={34} total={TOTAL_SLIDES} chapter="AI safety" />
      <Frame>
        <h1 className="title title-sm">Generate the test first.<br/>Then the implementation.</h1>
        <div className="two-col" style={{marginTop: 20}}>
          <div className="col">
            <CodeHeader tag="Workflow" kind="good" title="Test-first with an AI in the loop" />
            <ol className="clean mono-numbered" style={{fontSize: 32, marginTop: 10}}>
              <li>Describe the behavior in English.</li>
              <li>Ask the AI for tests that pin that behavior.</li>
              <li>Review the tests. Delete the low-value ones.</li>
              <li>Ask the AI to implement until tests pass.</li>
              <li>Review the implementation against the tests you kept.</li>
            </ol>
          </div>
          <div className="col" style={{justifyContent: 'center'}}>
            <div className="callout good">
              <span className="label">Why it works</span>
              The test becomes a contract the AI cannot quietly violate. Every subsequent diff must keep the tests green.
            </div>
            <div className="callout" style={{marginTop: 24}}>
              <span className="label">Caveat</span>
              You still need to design the tests. AI is much better at <em>encoding</em> behavior than <em>deciding</em> what behavior matters.
            </div>
          </div>
        </div>
      </Frame>
    </Slide>
  );
}

function S35_ReviewAITests() {
  return (
    <Slide label="Review AI tests">
      <SlideMeta num={35} total={TOTAL_SLIDES} chapter="AI safety" />
      <Frame>
        <h1 className="title title-sm">AI-generated tests need the same review as AI-generated code.</h1>
        <div style={{fontSize: 36, color: 'var(--muted)', marginTop: 10, maxWidth: 1500, lineHeight: 1.3}}>
          A test you don't understand is a test that can silently stop protecting you.
        </div>
        <div style={{marginTop: 40}}>
          <div className="check-row"><span className="mark">✓</span><span>Is the name a description of behavior?</span></div>
          <div className="check-row"><span className="mark">✓</span><span>Does the assertion tie to an observable outcome?</span></div>
          <div className="check-row"><span className="mark">✓</span><span>Are mocks targeting boundaries, not the unit under test?</span></div>
          <div className="check-row"><span className="mark">✓</span><span>Would a correct refactor keep this test green?</span></div>
          <div className="check-row"><span className="mark no">✗</span><span>Does it assert internal state, call counts on the SUT, or raw floats?</span></div>
        </div>
      </Frame>
    </Slide>
  );
}

function S36_RedGreenRefactor() {
  return (
    <Slide label="Red-green-refactor with AI">
      <SlideMeta num={36} total={TOTAL_SLIDES} chapter="AI safety" />
      <Frame>
        <h1 className="title title-sm">Red-green-refactor works with AI in the loop.</h1>
        <div className="three-col" style={{marginTop: 40}}>
          <div className="col">
            <div className="pill bad">1 · Red</div>
            <div style={{marginTop: 20, fontSize: 30, color: 'var(--ink-2)', lineHeight: 1.35}}>
              Write (or have AI write) a failing test for the next behavior. Confirm it actually fails for the right reason.
            </div>
          </div>
          <div className="col">
            <div className="pill good">2 · Green</div>
            <div style={{marginTop: 20, fontSize: 30, color: 'var(--ink-2)', lineHeight: 1.35}}>
              Ask the AI for the minimal change to make it pass. Do not accept diffs that edit unrelated files.
            </div>
          </div>
          <div className="col">
            <div className="pill">3 · Refactor</div>
            <div style={{marginTop: 20, fontSize: 30, color: 'var(--ink-2)', lineHeight: 1.35}}>
              Let AI clean up internals. The tests stay green — that's the proof it didn't change behavior.
            </div>
          </div>
        </div>
        <Footnote>This is the same loop humans have used for 25 years. AI just makes each step faster, not safer.</Footnote>
      </Frame>
    </Slide>
  );
}

function S37_GuardContract() {
  return (
    <Slide label="Guard the contract">
      <SlideMeta num={37} total={TOTAL_SLIDES} chapter="AI safety" />
      <Frame>
        <div className="eyebrow">The mental model</div>
        <h1 className="title">Guard the contract.<br/>Let AI change the internals.</h1>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 44, marginTop: 40, flex: 1}}>
          <div>
            <div className="pill">Contract — tests pin this</div>
            <ul className="clean" style={{marginTop: 24, fontSize: 30, color: 'var(--ink-2)'}}>
              <li>— Inputs, outputs, error shapes</li>
              <li>— Observable side effects</li>
              <li>— Public API signatures</li>
              <li>— Invariants that matter for users</li>
            </ul>
          </div>
          <div>
            <div className="pill bad">Internals — leave AI free</div>
            <ul className="clean" style={{marginTop: 24, fontSize: 30, color: 'var(--ink-2)'}}>
              <li>— Private methods, helpers</li>
              <li>— Data structures</li>
              <li>— Call order between internal functions</li>
              <li>— Anything prefixed with <code className="inline">_</code></li>
            </ul>
          </div>
        </div>
        <Footnote>If a test fails during refactor, ask: did the contract change, or did the test overreach?</Footnote>
      </Frame>
    </Slide>
  );
}

function S38_RegressionSuite() {
  return (
    <Slide label="Safety net for AI agents">
      <SlideMeta num={38} total={TOTAL_SLIDES} chapter="AI safety" />
      <Frame>
        <h1 className="title title-sm">A regression suite is a safety net for AI agents.</h1>
        <div style={{fontSize: 40, color: 'var(--muted)', maxWidth: 1500, marginTop: 10, lineHeight: 1.3}}>
          When an AI agent runs <code className="inline">pytest</code> in a loop and uses the result to decide its next move, the quality of your suite becomes its reasoning boundary.
        </div>
        <div className="two-col" style={{marginTop: 50}}>
          <div className="col">
            <div className="callout good">
              <span className="label">Strong suite</span>
              Agent tries a fix → tests go red → agent reverts → tries again. The agent converges toward correct.
            </div>
          </div>
          <div className="col">
            <div className="callout bad">
              <span className="label">Weak suite</span>
              Agent tries a fix → tests still green → agent ships. The bug is now harder to find than before.
            </div>
          </div>
        </div>
      </Frame>
    </Slide>
  );
}

function S39_FlakyTrainsIgnore() {
  return (
    <Slide label="Flaky tests train ignorance">
      <SlideMeta num={39} total={TOTAL_SLIDES} chapter="AI safety" />
      <Frame>
        <div className="eyebrow">Second-order effect</div>
        <h1 className="title">Flaky tests train everyone —<br/>and every agent — to ignore failures.</h1>
        <div style={{marginTop: 50, display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '36px 44px', fontSize: 34, color: 'var(--ink-2)', lineHeight: 1.35, alignItems: 'baseline'}}>
          <div style={{fontFamily: 'var(--font-mono)', color: 'var(--accent)', fontSize: 28}}>DAY 1</div>
          <div>Test flakes on CI. Someone reruns. It passes.</div>
          <div style={{fontFamily: 'var(--font-mono)', color: 'var(--accent)', fontSize: 28}}>WEEK 1</div>
          <div>Team learns "just rerun it." PRs merge through yellow builds.</div>
          <div style={{fontFamily: 'var(--font-mono)', color: 'var(--accent)', fontSize: 28}}>MONTH 1</div>
          <div>AI agent sees a failure → reruns → passes → marks task done.</div>
          <div style={{fontFamily: 'var(--font-mono)', color: 'var(--bad)', fontSize: 28}}>EVENTUALLY</div>
          <div>A real regression hides inside the noise. Nobody looks.</div>
        </div>
      </Frame>
    </Slide>
  );
}

function S40_SameTests() {
  return (
    <Slide label="Same tests" className="sect-deep">
      <SlideMeta num={40} total={TOTAL_SLIDES} chapter="Closing" />
      <Frame>
        <div className="eyebrow">The thesis, restated</div>
        <h1 className="title title-lg">The same tests that make<br/>human changes safer<br/>make AI changes safer.</h1>
        <div style={{fontSize: 40, color: 'var(--ink-2)', maxWidth: 1400, marginTop: 40, lineHeight: 1.3}}>
          You don't need two testing strategies. You need one — held to a high bar — applied consistently.
        </div>
      </Frame>
    </Slide>
  );
}

function S41_Checklist() {
  return (
    <Slide label="Checklist">
      <SlideMeta num={41} total={TOTAL_SLIDES} chapter="Closing" />
      <Frame>
        <div className="eyebrow">For every test, ask</div>
        <h1 className="title">Is this test worth keeping?</h1>
        <div style={{marginTop: 30}}>
          <div className="check-row"><span className="mark">01</span><span>Does the name describe a behavior, not a function?</span></div>
          <div className="check-row"><span className="mark">02</span><span>If I refactored the internals correctly, would this stay green?</span></div>
          <div className="check-row"><span className="mark">03</span><span>Does it run deterministically, without network, time, or randomness?</span></div>
          <div className="check-row"><span className="mark">04</span><span>Does it fail with a message that tells me what broke?</span></div>
          <div className="check-row"><span className="mark">05</span><span>Does it patch boundaries, not the unit under test?</span></div>
          <div className="check-row"><span className="mark">06</span><span>Would I notice if someone deleted it?</span></div>
        </div>
      </Frame>
    </Slide>
  );
}

function S42_Monday() {
  return (
    <Slide label="Monday">
      <SlideMeta num={42} total={TOTAL_SLIDES} chapter="Closing" />
      <Frame>
        <div className="eyebrow">What to do Monday</div>
        <h1 className="title">Three things to change this week.</h1>
        <div style={{marginTop: 30}}>
          <ol className="clean mono-numbered" style={{fontSize: 40, lineHeight: 1.3}}>
            <li>Add an <code className="inline">autouse</code> fixture that blocks real network and freezes the clock in your test package.</li>
            <li>Rewrite the three loudest flaky tests to be deterministic — or delete them.</li>
            <li>Put your test-quality bar in the prompt your team uses when asking AI to write tests.</li>
          </ol>
        </div>
      </Frame>
    </Slide>
  );
}

function S43_Reading() {
  return (
    <Slide label="Further reading">
      <SlideMeta num={43} total={TOTAL_SLIDES} chapter="Closing" />
      <Frame>
        <div className="eyebrow">Further reading</div>
        <h1 className="title title-sm">Where to go deeper.</h1>
        <div style={{marginTop: 30, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36, fontSize: 30, color: 'var(--ink-2)', lineHeight: 1.4}}>
          <div>
            <div style={{fontFamily: 'var(--font-mono)', color: 'var(--accent)', fontSize: 22, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12}}>PyTest</div>
            <div>docs.pytest.org — the built-in fixtures reference is worth a full read.</div>
          </div>
          <div>
            <div style={{fontFamily: 'var(--font-mono)', color: 'var(--accent)', fontSize: 22, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12}}>Mocking</div>
            <div>Ned Batchelder's "Stop using mocks" — a grounding essay on fakes.</div>
          </div>
          <div>
            <div style={{fontFamily: 'var(--font-mono)', color: 'var(--accent)', fontSize: 22, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12}}>Test design</div>
            <div>Kent Beck's <em>Test-Driven Development: By Example</em>. Still the clearest book on the loop.</div>
          </div>
          <div>
            <div style={{fontFamily: 'var(--font-mono)', color: 'var(--accent)', fontSize: 22, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12}}>AI workflows</div>
            <div>Any framework you like for red-green-refactor — the important part is that the loop is short.</div>
          </div>
        </div>
      </Frame>
    </Slide>
  );
}

function S44_QA() {
  return (
    <Slide label="Q&A" className="chapter">
      <SlideMeta num={44} total={TOTAL_SLIDES} chapter="End" />
      <Frame>
        <div className="chapter-num">FIN</div>
        <h1 className="title" style={{fontSize: 180, color: 'var(--bg)', lineHeight: 0.95}}>Questions.</h1>
        <div style={{marginTop: 'auto', fontFamily: 'var(--font-mono)', fontSize: 26, color: '#9ea4b0', letterSpacing: '0.04em'}}>
          Thanks for listening · Example code in <code style={{color: '#fff'}}>examples/</code>
        </div>
      </Frame>
    </Slide>
  );
}

Object.assign(window, {
  S31_AIChapter, S32_PlausibleNotCorrect, S33_PromptWithBar, S34_TestFirst,
  S35_ReviewAITests, S36_RedGreenRefactor, S37_GuardContract, S38_RegressionSuite,
  S39_FlakyTrainsIgnore, S40_SameTests, S41_Checklist, S42_Monday, S43_Reading, S44_QA,
});
