# Movens-Live project page

The page introduces humanoid full-duplex interaction through recorded Unitree G1 examples and links to the paper. It uses plain HTML, CSS and browser JavaScript. There is no build step or external runtime dependency.

- Open `index.html` directly or serve the directory with `python3 -m http.server 8000 --bind 127.0.0.1`. Use a server with byte-range support to test seeking on large files.
- The page markup and metadata live in `index.html`. Styles and playback behavior live in `static/css` and `static/js`. The figures, videos, local paper and typeface live in `static/`.
- Check the page at phone and desktop widths. Verify seeking in the complete video and transitions between short clips. Test changing clips with sound on and with reduced motion enabled.
- Keep original footage and camera metadata out of the site. Only use redacted camera views. Check cue times and chapter markers if replacing the videos.
- GitHub Pages serves the root of main. Test locally before publishing. A revert of the site change restores the previous version.

## Media updates

The `tracks` array for a clip in `static/js/tasks.js` holds intervals in seconds for the user, motion and optional third-party speech. The highlighted `cues` use the same local clock. Times describe the edited demonstration and should not be used to measure inference latency. Recheck audio and markers when modifying a recording.

The short preview is a 14.25 s excerpt with an audio envelope in `static/js/main.js`. The complete film is unchanged. Its seek line, chapter markers and controls are drawn by the page. The first load requests the preview only and respects reduced motion.

The paper link points to `static/movens-live.pdf`. Update the page and README citation together when an archival identifier is available.
