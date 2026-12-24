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

## Cover and full demonstration

Check the control center on the poster, after playback and seek, in fullscreen and after returning. Both centers should agree to within one CSS pixel. Confirm the video can resume and short clips still work. Verify the title stays on one line with the mark, the text remains selectable and there is no horizontal overflow. Check the deployed page and its styles after release.

### Cover and playback checks

- Chrome reproduced an offset of 255.74 pixels left and 7 pixels down in the full demo at 1440 pixels. After the change the maximum deviation was less than 0.01 CSS pixels on both axes. Checked the poster, initial pause, chapter jump, seek, fullscreen and exit at six widths from 320 to 1920 pixels.
- Played all 24 task recordings at desktop and emulated phone sizes. Tested pause, resume and the final cue in each recording. The largest measured center error was 0.0078125 CSS pixels. Verified fullscreen on both players. Browser audio output was disabled.
- Checked layout at 17 widths. Verified title alignment, waveform movement and its static reduced-motion state, the paper and task links, and removal of the Table 9 and footer download links. All media files and the paper are unchanged.

### Research resources

Verify source and weight destinations from the header and citation section. Check mobile widths, keyboard navigation, old release text and media behavior on the published page.

Local verification passed at 17 widths from 320 to 1920 pixels. The two artifact destinations appeared in both locations. The three README links selected the correct clip and the media controls, task switching, figure viewer and citation copy checks passed.

## Author credits and research links

Compare the 11 names and affiliation markers to page 1. Verify the three seals load locally, all four resources are distinct and the benchmark link targets the task distribution. Check the reading order, contrast, keyboard focus, hit areas and wrapping from 320 to 1920 pixels. Inspect the desktop and phone renders, including with reduced motion. Play and pause both player types, seek in the long demo, switch tasks and check the figure and citation. Recheck the public HTML, stylesheet and images after deployment. Fix and repeat any failing check.

The first pass caught a long affiliation overflowing its column on small screens. The revised grid reserves enough space for the full name. Chrome passed the cover checks at 50 widths from 320 to 2560 pixels. The lowest text-to-background contrast among the four resource links was 12.95:1. Keyboard navigation reached the links in order and opened the benchmark. The links and seals also rendered with JavaScript disabled.

The 17-width navigation and layout suite passed, including task switching, figure viewing and citation copy. Verified the six links from the benchmark to example clips at 390 and 1440 pixels. The demo and task controls remained centered through pause, seeking and fullscreen. Phone checks used browser emulation with speaker output disabled.

## Separate data resources

Check that Dataset and Benchmark are disabled, have no URLs and do not change the scroll position or location on click. Verify the three live links, keyboard order, title credits, institution seals, media controls and section navigation. Check the five labels and icons for overlap on phones and desktops.

Chrome checked the resource layout at 56 widths from 320 to 2560 pixels. Both disabled controls in each location had no URL. Clicking them left the location and scroll position unchanged. Keyboard navigation skipped them. The three live links and two placeholders also rendered with JavaScript disabled. The navigation, gallery, player, figure and citation checks passed.

## Paper credits

Compare every page outside the author block with the previous PDF. Check the order of all 11 authors, their superscripts and the five institution links. Inspect phone and desktop layouts, then verify the deployed assets.

The pixel comparisons passed. Chrome showed no overlaps from 320 to 2560 pixels and preserved the two unlinked data badges.

## Equal contribution

Check that only Tinghong Ye and Wendong Bu have asterisks, that Juncheng Li has the only envelope and that the notes fit on phones. Compare all 30 pages of the linked paper to the previous version outside the updated author line and footnote. Check that the citation names stay free of markers.

Chrome passed 56 viewport widths from 320 to 2560 pixels. Both PDFs matched their originals at 144 dpi outside the first author line and the footnote. The public paper retained all 627 links and 269 named destinations.

## Paper resource links

Check icon alignment and legibility at page width. Verify three external targets, five visible names and no new disabled or placeholder URLs. Compare both 30-page exports against their own previous versions, including destinations and the first figure. Hold publication if any text or existing links shift.

At 144 dpi, the only changed pixels were on the first page in the new resource row. Both 30-page PDFs retained their text and previous annotations. The three new link rectangles cover their icons and labels. Each destination returned HTTP 200. The public PDF retains its 269 named destinations.

## Paper link typography

The single centered URL is clickable across the full address. Both 30-page editions passed text comparisons. The 144 dpi comparison found changes only at the link on page 1 and the end of the abstract on page 2. All other annotations and named destinations were preserved. Compare the downloaded PDF to the verified copy after deployment.

## Author and affiliation update

Check the HTML and BibTeX against the name order on the first page. Match each seal, link and label to its affiliation number. Check for overlapping names and clipped text on desktop and mobile. Compare all pages outside the byline, affiliations and corresponding author note. Resolve discrepancies before deploying.

Chrome passed 56 widths from 320 to 2560 pixels, including the two-row layout. Keyboard navigation, the demo and the six task categories remain accessible. The 30-page PDFs each match the previous edition at 144 dpi outside the first-page author block, affiliations and footnote. The document links and named destinations are unchanged.

## Interaction preview

Compare the original cover with the revised one. Inspect motion at each edit, including the loop, and match duration, poster, sound and seek range. Use browser checks across phone, tablet, laptop and wide screens to catch clipped subjects, text overflow and hidden controls. Check pausing, seeking, keyboard access, reduced motion, the full film and a task. Correct and retest any failing cases before release. Confirm the public asset versions.

Chrome passed 56 widths from 320 to 2560 px. At 390, 768 and 1440 px, the browser requested one video, displayed all five cues and passed seeking, mute, loop and scroll checks. Reduced motion, keyboard access, the full film and the six task groups passed. A continuous run crossed the loop boundary with zero dropped frames on the test machine. Both encodes contain 1,380 frames and the same audio. No frozen or black frames were detected.

## Full-duplex opening

Verify the laptop question and reply appear first, then compare speech and motion times against the uncut recordings. Check muted playback, cue boundaries, both frame sizes, picture and sound around the loop, the desktop logo offset, narrow screens, keyboard controls, seeking, reduced motion and the gallery. Recheck failures before publishing and compare the live files to the tested versions.

Checked 56 widths from 320 to 2560 px. Compared the previous layout with the revised layout at 13 widths. Only the desktop seals and their labels moved horizontally, by 6 px. The narrow layout reserves another 20 px for the second caption. Checked the order and timing of the cues, fixed caption columns, audio controls, seeking, scroll, reduced motion, the full film and all six task groups. Both exports passed frame count, duration, audio alignment, privacy and loop checks. The desktop and mobile videos each contain 1,200 frames.

## Dataset links

Check HTTP status and repository identity for both datasets without credentials. Inspect the header and footer with and without JavaScript. Test the keyboard tab order, section navigation and mobile wrapping. Correct and rerun any failed comparisons and verify the published HTML.

Chrome passed at 56 widths from 320 to 2,560 px. The five resource links are keyboard accessible. Both rows link to the correct datasets in a new tab and work without JavaScript. Minimum contrast was 12.95 to 1. Section navigation, demo playback and gallery navigation passed. The Hub viewer lists 258,045 training sessions, 512 validation sessions and 1,024 benchmark sessions.

## Aggregate counter

Chrome produced identical full-page screenshots at 1440 × 900 and 393 × 852 with motion reduced and video requests held constant. Local tests checked hidden tabs, repeat visits, day boundaries, storage denial, privacy preferences, blocked requests, and duplicate media events. A production-origin dry run reached the remote database without incrementing counts. Anonymous reads returned 404 and an unrelated origin returned 403.
