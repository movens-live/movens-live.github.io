# Movens-Live project page

The page introduces humanoid full-duplex interaction through recorded Unitree G1 examples and links to the paper. It uses plain HTML, CSS and browser JavaScript. There is no build step or external runtime dependency.

- Open `index.html` directly or serve the directory with `python3 -m http.server 8000 --bind 127.0.0.1`. Use a server with byte-range support to test seeking on large files.
- The page markup and metadata live in `index.html`. Styles and playback behavior live in `static/css` and `static/js`. The figures, videos, local paper and typeface live in `static/`.
- Check the page at phone and desktop widths. Verify seeking in the complete video and transitions between short clips. Test changing clips with sound on and with reduced motion enabled.
- Keep original footage and camera metadata out of the site. Only use redacted camera views. Check cue times and chapter markers if replacing the videos.
- GitHub Pages serves the root of main. Test locally before publishing. A revert of the site change restores the previous version.

## Media updates

The `tracks` array for a clip in `static/js/tasks.js` holds intervals in seconds for the user, motion and optional third-party speech. The highlighted `cues` use the same local clock. Times describe the edited demonstration and should not be used to measure inference latency. Recheck audio and markers when modifying a recording.

The 20-second preview opens with the laptop question during backward walking. The second shot uses Interruption 06 from 6.20 to 12.20 seconds on the gallery clock. The last shot uses Backchannel 04 from 2.80 to 8.80 seconds. The half-second dissolves fall between interactions. Keep the original timing of speech relative to action and keep the laptop screen obscured. Robot speech and motion in this preview are prerecorded.

The caption rows in `static/js/main.js` pair the user's words with the G1 movement or spoken reply. An empty speech field starts a new shot with the user row hidden until the speaker comes in. Check each transition with audio muted. At 920 px and below the film sits above the title. The desktop affiliation row has a 6 px left offset and narrow screens keep their centered layout.

Both H.264 exports run at 60 fps with the same AAC audio. The browser selects `static/videos/preview-mobile.mp4` up to 720 px and `static/videos/preview.mp4` on wider screens. With reduced motion enabled, the poster stays visible until playback starts manually. After an edit, update the poster, captions and audio envelope in `static/js/main.js`, the seek range in `index.html` and the version strings on all changed assets. The complete film has its own seek line, chapter markers and controls.

All paper links use [arXiv:2612.33213](https://arxiv.org/abs/2612.33213). Keep the BibTeX in `index.html` and `README.md` in sync with the code repository. Retain the local PDF for existing bookmarks.

## Paper overview and benchmark

Figure 1 is linked at [the overview](https://movens-live.github.io/#overview). The inline image and viewer share the 3,430 × 2,060 WebP rendered from the paper. The normalized rectangles in the figure viewer are left, top, width and height. Recheck all of them if the paper artwork changes.

The HTML table in the benchmark is the source for both dot plots in `static/js/distribution.js`. One dot represents one test session. Both columns must sum to 1,024 for this version of Table 9. There is no correspondence between the angular positions in the two plots. Keep each row’s group key paired with the matching video gallery tab. Check task selection on touch and keyboard and verify that the example link opens the right group.

The local fonts are Newsreader for display and Source Sans 3 for text. When publishing, refresh the short SHA-256 query values on changed styles, browser scripts and the paper overview. The gallery uses one shared query value from the initial video source for all its clips and posters. Refresh this value when re-rendering media, keeping the fallback poster, video source and open-clip link together.

## Player geometry

Measure the play button against the video rectangle. The transport controls occupy a separate row below the picture. The long film and all short clips share the same grid cell arrangement in normal and fullscreen playback. The opening title mark follows the preview audio envelope. It stays still when the preview is paused or the visitor prefers reduced motion.

The public implementation is maintained at https://github.com/yediong/Movens-Live and the inference export at https://huggingface.co/Tinghong-Ye66/Movens-Live. The export was updated after the paper experiments. The [training and validation release](https://huggingface.co/datasets/Tinghong-Ye66/Movens-Duplex) and [benchmark](https://huggingface.co/datasets/Tinghong-Ye66/Movens-Duplex-Bench) are hosted separately. Use the split sizes from the two dataset cards when updating the benchmark introduction.

## Cover credits and destinations

Check the author order and affiliation numbers against the first page of the local PDF. Tinghong Ye and Wendong Bu are joint first authors, marked with an asterisk. Juncheng Li is the corresponding author, marked with a text envelope (✉︎). The affiliation order is Zhejiang University, Unitree Robotics, Ant Group, Peking University and University of Chinese Academy of Sciences. Tinghong Ye has affiliations 1, 2 and 3. Keep these marks out of the BibTeX names. Paper, Code and Model weights link to published resources. The shared resource icon comes from [Hugging Face](https://huggingface.co/brand). Dataset and Benchmark use the same styling as Model weights in both resource rows. Keep the links in the introduction and footer in sync with the two dataset cards. The navigation bar has an independent section link to the benchmark description.

The five institution logos in `static/images/affiliations/` are bundled locally. The source files come from [Zhejiang University](https://www.zju.edu.cn/514/list.htm), [Peking University](https://vim.pku.edu.cn/xzzq/), the [University of Chinese Academy of Sciences](https://onestop.ucas.edu.cn/home/info/6b9e95dc-5785-4eee-b25f-1f884698cfc3), [Unitree Robotics](https://www.unitree.com/) and [Ant Group](https://www.antgroup.com/en/news-media/media-library?type=Logo). The Zhejiang artwork has an off-center white margin. Its positioning in the stylesheet is specific to that file.

The first page of `static/movens-live.pdf` links to https://movens-live.github.io/ below the affiliations. The website contains the individual resource links. Keep the paper abstract free of the repeated address. The web PDF and Overleaf sources have separate pagination. Compare each export to its own previous version before publication.

The optional page counter runs only on the production origin. It stores a single hour number in browser storage to approximate daily and hourly browser counts in UTC+8. Do Not Track and Global Privacy Control disable collection.
