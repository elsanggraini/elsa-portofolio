# Portfolio Customization Guide (Elsa Anggraini)

This portfolio is built with pure **HTML5, CSS3, and Vanilla JavaScript**—ready to open directly in any browser or deploy straight to **GitHub Pages** without any build step.

## File Structure

- `index.html` — Landing page overview (Hero, Stats, Quick Nav, About & Skills, Education, Featured Projects, Experiences, Certifications, Let's Connect)
- `about.html` — Full bio, multidisciplinary engineering pillars, and interactive skills matrix
- `projects.html` — Full searchable & filterable 12-project archive (Archive Table & Card Grid + Project Detail Modal)
- `education.html` — UBSI academic profile & JUTEI Vol. 10 No. 1 publication spotlight
- `experience.html` — Filterable work, community, and leadership timeline
- `certificates.html` — Filterable certification showcase with credential preview modal
- `contacts.html` — Direct contact copy buttons & validated inquiry form
- `css/style.css` — Colors, typography (`Playfair Display`, `Plus Jakarta Sans`, `JetBrains Mono`), and mobile-first responsive layout
- `js/data.js` — **Main editable content file** (projects, skills, experiences, certificates, bio, links)
- `js/script.js` — Shared header/footer, filters, search, modals, and form validation

## How to Add, Edit, or Remove Content

### 1. Add / Edit / Delete Projects, Certificates, Experience, or Skills
Open `js/data.js`:
- **Projects**: Find `projects: [ ... ]`.
  - Copy any `{ ... }` object block to add a new project, or delete a block to remove one.
  - Set `featured: true` on up to 3 projects you want highlighted on `index.html`.
  - Set `filterCategory` to one of `"Mobile & Software"`, `"Data & Analytics"`, `"UI/UX Design"`, or `"Research & IoT"`.
- **Certificates**: Find `certificates: [ ... ]` and add/remove blocks.
- **Experiences**: Find `experiences: [ ... ]` and add/remove blocks.
- **Skills**: Find `skills: [ ... ]` and edit any skill array.
- **CV PDF Link**: Place your PDF in an `assets/` folder (e.g. `assets/CV_Elsa_Anggraini.pdf`) and set `profile.cvUrl: "assets/CV_Elsa_Anggraini.pdf"` in `js/data.js`.

### 2. Edit Navigation Links
Open `js/script.js` and edit `NAV_ITEMS` at the top of the file—changes apply automatically across all 7 HTML pages and the mobile drawer.

### 3. Edit Colors or Fonts
Open `css/style.css` and adjust variables inside `:root { ... }` at the top of the file:
- `--bg-primary: #020518;`
- `--bg-surface: #081636;`
- `--accent-surface: #1E3A6E;`
- `--accent-cream: #F9F2D6;`
- `--font-serif` / `--font-sans` / `--font-mono`
