# Movens-Live

**Humanoid Full-Duplex Interaction with Concurrent Speech and Whole-Body Motion**

[Project page](https://movens-live.github.io/) · [Paper](static/movens-live.pdf) · [Full demonstration](static/videos/movens-live_demo.mp4)

Movens-Live studies how a humanoid can keep listening while speaking and moving. The [task explorer](https://movens-live.github.io/#tasks) contains 24 individual Unitree G1 recordings with synchronized cues and motion timelines.

| Interaction | Expected behavior |
| --- | --- |
| Turn-taking | Act after the request is complete. |
| Interruption | Switch to a new request mid-motion. |
| Backchannel | Continue through a brief acknowledgment. |
| Pause | Wait for the rest of the sentence. |
| Hesitation | Follow the speaker’s final intent. |
| Third-party speech | Keep following the intended speaker. |

The Movens-Duplex benchmark includes 260,197 audiovisual sessions and 1,024 human-verified test sessions. This repository contains the static research page and demonstration media. Training code, model weights and dataset releases are separate.

## Local preview

Open `index.html` in a modern browser. No build or package installation is required. For a local HTTP preview, run the following in this directory and open [localhost](http://127.0.0.1:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

For seeking directly into large videos before the full file has loaded, use a static host with HTTP byte-range support.

## Files

- `index.html` contains the paper, author list, chapter markers and citation.
- `static/js/tasks.js` defines clips, speech and motion intervals and seek points.
- `static/js/main.js` handles the players, navigation and interactive figures.
- `static/css/style.css` contains the responsive layout and motion preferences.
- `static/videos/tasks/` and `static/images/tasks/` pair videos and posters by filename.
- `static/fonts/` contains Manrope and its SIL Open Font License.

## Citation

```bibtex
@misc{ye2026movenslive,
  title  = {Movens-Live: Humanoid Full-Duplex Interaction with Concurrent Speech and Whole-Body Motion},
  author = {Ye, Tinghong and Bu, Wendong and Pang, Xinglei and Li, Zekai and Long, Yujin and Liu, Zhiyuan and Ma, Tao and Li, Juncheng and Xiao, Jun and Zhuang, Yueting and Tang, Siliang},
  year   = {2026},
  url    = {https://movens-live.github.io/}
}
```
