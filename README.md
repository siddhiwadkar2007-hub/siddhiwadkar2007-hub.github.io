# Siddhi Wadkar — Personal Portfolio Website

Personal portfolio website created for **Digital Literacy Activity 6: Portfolio Website Creation**.

## Project Structure

```text
protfolio/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   ├── favicon.svg
│   └── images/
│       ├── profile.jpg                    # Profile photograph
│       └── sih-2026-certificate.jpg       # SIH 2026 Certificate of Participation
├── .nojekyll
└── README.md
```

## How to Update Your Portfolio in the Future

### 1. Update Your Profile Photograph
1. Place your photograph inside `assets/images/` (for example, `assets/images/profile.jpg` or `.webp`).
2. In `index.html`, find the `<img>` inside `#home` (`class="profile-photo"`) and update `src="assets/images/profile.jpg"`.
3. Recommended size: square or portrait photo around `600x600px` under `300 KB` for fast loading.

### 2. Update Your SIH 2026 Certificate Image
1. Place your original certificate image inside `assets/images/` (for example, `assets/images/sih-2026-certificate.jpg`).
2. In `index.html`, find `id="certificate-image"` inside `#achievements` and update `src="assets/images/sih-2026-certificate.jpg"`.
3. Do the same for `id="modal-certificate-img"` (or let `js/main.js` sync it automatically when opened).

### 3. Add or Update Projects
1. Open `index.html` and locate `<section id="projects">`.
2. Copy an existing `<article class="card project-card reveal">...</article>` block.
3. Update the badge, title, description, and meta chips.
4. Only add a `.project-actions` link block when you have a real GitHub repository or live demo URL.
