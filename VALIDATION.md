# Acceptance checks

The original page has no automated test suite. Check markup links, asset availability, JavaScript syntax and the media inventory. Use FFprobe to verify all 24 MP4 files and Playwright with Chrome to exercise actual video playback.

Verify 390, 520, 820 and 1440 px layouts, section navigation, all task switches, chapter seeking, pause, mute, copy and paper links. Check reduced motion, keyboard operation, narrow layouts, broken assets, stalled playback, location metadata, and unwanted simultaneous audio. Inspect screenshots after layout changes. Correct failures and repeat affected checks before integration.

## Verified locally

- Node syntax checks passed for both browser scripts. Local assets, anchor links and the paper copy were checked.
- FFprobe verified 24 distinct MP4s, each with 1280 × 720 H.264 video and aligned AAC audio. Every poster exists. Cues and track bounds fit their clip durations.
- Playwright with Chrome exercised all 24 clip selections and their final cues, seven chapter jumps, keyboard seeking, range controls, mute, pause, fullscreen and mutually exclusive playback. Only the preview video was requested at entry.
- At 17 viewport widths between 320 and 1920 CSS pixels the page and controls stayed inside the viewport. At 390, 820 and 1440 pixels the suite also tested reduced motion, task changes, menu navigation, abstract, comparison, diagram highlights, all eight figure links and BibTeX copy.
- Direct-file and local HTTP tests both passed first-load seeking. The browser checks used emulated mobile dimensions. Physical phones and the production host were not tested for this revision.

## Paper figure and type revision

Compare the first figure and all twelve counts with the paper. Check zoom and keyboard close, hover, selection, touch and reset in the distribution, embedded font loading, the no-script data table, reduced motion and mobile layout. Run the previous playback and navigation checks. Check the public HTML and a fresh browser load after the Pages build. Fix and retest any regression.

### Results for the figure and type revision

- Verified the rendered figure against page 1, the two sets of six counts against Table 9 and all 2,048 SVG marks against their corresponding table cells. Tested all five figure views at widths of 320, 390, 820, 1024 and 1440 pixels. Confirmed the table and figure remain visible without scripting.
- Tested mouse, keyboard and emulated touch selection, clearing a selection, both dot plots and navigation from each of the six tasks to the corresponding four recordings. Checked all nine figure links, zoom controls and dialog dismissal.
- The layout suite passed at 17 widths from 320 to 1920 pixels, including local font loading, captions, controls and no horizontal page overflow. Confirmed the demo chapters, seek buttons, sound controls, fullscreen and all 24 clips and final cues in Chrome.
- Compared each AAC stream with the previous release by SHA-256. All 24 matched. The tests used emulated phone sizes and disabled browser audio output. Physical phone screens and sound from speakers were not tested.
