# My BCA Portfolio

## Folder structure
    portfolio/
    ├── index.html
    ├── css/style.css
    ├── js/script.js
    ├── images/        (create this for your photo and certificates)
    └── resume.pdf     (add your own)

The three source files must stay in these places, or the page loses its styles or scripts.

## How to run
Unzip the folder, then double-click `index.html`. No installation or server is needed.

## How to customise
Text in [square brackets] is waiting for your details.

| What | Where |
|---|---|
| Name, intro, About, Education, location | `index.html` |
| GitHub, LinkedIn, email, resume, photo | top of `js/script.js` (`links`, `profilePhotoFile`) |
| Skills | `skills` (delete what you have not learned; level 1 to 3) |
| Achievements | `achievements` |
| Projects | `projects` |
| Certificates | `certificates` |
| Activities and their dates | `activities`, and `[Date]` in the `activityList` code below it |
| Colours | top of `css/style.css` |

### Adding a real achievement
Replace one `sampleAchievement(...)` line with:

    { category: "Programming", title: "...", description: "...", date: "2026-27",
      image: "images/proof.jpg", link: "https://...", sample: false },

Certificates work the same way:

    { title: "...", issuer: "...", date: "...", image: "images/cert.jpg", sample: false },

`image` must be a picture (JPG or PNG), not a PDF.

### Adding project links
After the `projects` list, add lines such as (0 is the first project):

    projects[0].github = "https://github.com/you/portfolio";
    projects[0].demo = "https://you.github.io/portfolio";

Change its status to "Completed" only when it is finished.

## Good to know
- The contact form has no server. It opens the visitor's own email app.
- Before sharing the site, delete every sample entry you cannot replace with a real one.
