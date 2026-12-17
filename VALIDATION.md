# Acceptance checks

The original page has no automated test suite. Check markup links, asset availability, JavaScript syntax and the media inventory. Use FFprobe to verify all 24 MP4 files and Playwright with Chrome to exercise actual video playback.

Verify 390, 520, 820 and 1440 px layouts, section navigation, all task switches, chapter seeking, pause, mute, copy and paper links. Check reduced motion, keyboard operation, narrow layouts, broken assets, stalled playback, location metadata, and unwanted simultaneous audio. Inspect screenshots after layout changes. Correct failures and repeat affected checks before integration.

## Verified locally

- Node syntax checks passed for both browser scripts. Local assets, anchor links and the paper copy were checked.
- FFprobe verified 24 distinct MP4s, each with 1280 × 720 H.264 video and aligned AAC audio. Every poster exists. Cues and track bounds fit their clip durations.
- Playwright with Chrome exercised all 24 clip selections and their final cues, seven chapter jumps, keyboard seeking, range controls, mute, pause, fullscreen and mutually exclusive playback. Only the preview video was requested at entry.
- At 17 viewport widths between 320 and 1920 CSS pixels the page and controls stayed inside the viewport. At 390, 820 and 1440 pixels the suite also tested reduced motion, task changes, menu navigation, abstract, comparison, diagram highlights, all eight figure links and BibTeX copy.
- Direct-file and local HTTP tests both passed first-load seeking. The browser checks used emulated mobile dimensions. Physical phones and the production host were not tested for this revision.
