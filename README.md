# High-Value Python Unit Tests

This repository contains a self-contained HTML slide deck for a talk
on writing high-value Python unit tests with `pytest`, plus a few
runnable example test files used in the presentation.

The talk focuses on practical testing habits that protect behavior,
reduce flakiness, and make AI-assisted code changes safer to review
and ship.

## What's Included

- `index.html` is the main deck entry point and contains the full
  presentation, speaker notes, presenter mode, and deck runtime.
- `examples/` contains small Python test files that mirror concepts
  from the talk, including basics, fixtures, and mocking.
- `components/`, `styles.css`, and `deck-stage.js` contain split-out
  source files that mirror pieces of the deck for easier editing and
  reuse.

## Run Locally

No build step or local server is required. Open `index.html` directly
in a browser.

For presenter view, open the same file with `?presenter=1` or
`#presenter` in the URL.

## Presentation Controls

- `Left` / `Right` arrow keys navigate slides
- `Page Up` / `Page Down` navigate slides
- `Space` advances to the next slide
- `Home` / `End` jump to the first or last slide
- Number keys jump to slides `1` through `10`
- `R` resets the deck to slide 1
- `N` toggles the in-page speaker notes drawer
- `P` opens the presenter view popout

## Example Tests

The `examples/` directory contains small, presentation-friendly files
you can run directly with `pytest`, for example:

```bash
pytest -q examples/test_basics.py
pytest -q examples/test_fixtures.py
pytest -q examples/test_mocking.py
```

These files are intended as teaching examples rather than production
package tests.

## Editing Notes

The runnable deck is currently self-contained in `index.html`. If you
update the split-out files under `components/`, `styles.css`, or
`deck-stage.js`, keep them in sync with the single-file deck if you
want both versions to match.

## License

This project is licensed under the MIT License. See `LICENSE` for details.
