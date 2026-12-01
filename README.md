# HASEL Hand – project page

Static project page for the IROS 2026 paper *A Sensorless, Inherently Compliant Anthropomorphic Musculoskeletal Hand Driven by Electrohydraulic Actuators*.
Static page, no build step.

```
index.html      page
styles.css      styles (white background, see "Style" below)
script.js       scroll reveal, play-on-screen videos, copy BibTeX
assets/         logos, figures (from the final paper), web-encoded videos (~9 MB total)
_dev/           local scratch, ignored by git
```

## Style

White-background style modelled on srl-ethz.github.io/Electrohydraulic-Musculoskeletal-Robotic-Leg/ (Google Sans headings, rounded dark buttons, grey bands).

## Preview locally

```bash
cd hasel-hand-project-page
python3 -m http.server 8000   # then open http://localhost:8000
```

## Still to fill in

Search `TODO` in `index.html`:

- arXiv / PDF / IEEE links (buttons are currently greyed out as "soon")
- YouTube embed for the summary video (currently the local mp4 is used)
- DOI / pages in the BibTeX once the proceedings are out

## Publish on srl-ethz.github.io

1. Create a repo under the `srl-ethz` org (e.g. `srl-ethz/hasel-hand`), push this folder's contents to `main`.
2. Settings → Pages → Deploy from branch `main`, folder `/ (root)`.
   The page will be at `https://srl-ethz.github.io/hasel-hand/`.
3. Add a card to the directory page (`srl-ethz/srl-ethz.github.io`, `index.html`), at the top of the 2026 list:

```html
<li class="project-item" data-year="2026">
  <a class="project-card-link" href="https://srl-ethz.github.io/hasel-hand/" target="_blank" rel="noreferrer">
    <article class="project-card">
      <div class="project-media is-dark">
        <img src="assets/projects/hasel-hand.webp" alt="Anthropomorphic robotic hand driven by soft HASEL muscles in the forearm, mounted on a robot arm" loading="lazy">
      </div>
      <div class="project-body">
        <h3>A Sensorless, Inherently Compliant Anthropomorphic Musculoskeletal Hand Driven by Electrohydraulic Actuators</h3>
        <p class="project-venue">IEEE/RSJ IROS, 2026</p>
        <p class="project-authors">Misato Sonoda, Ronan Hinchet, Amirhossein Kazemipour, Yasunori Toshimitsu, Robert K. Katzschmann</p>
        <p class="project-note">
          A tendon-driven anthropomorphic hand powered entirely by remote Peano-HASEL muscles in the forearm, with grasp detection
          and contact-aware control from the actuator's operating current alone, without force sensors or encoders.
        </p>
      </div>
    </article>
  </a>
</li>
```

The thumbnail for that card is `directory-thumbnail/hasel-hand.webp` (copy it to `assets/projects/` in the directory repo).
