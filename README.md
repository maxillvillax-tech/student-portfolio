# Maxwell — Design Portfolio

A responsive portfolio website showcasing my graphic design work: event campaigns, social media design and advertising design.

## Pages

| Page | What it does |
|---|---|
| **Home** (`index.html`) | Animated welcome, profile photo, brief biography and menu. Plays a recorded voice welcome on the visitor's first click, with each menu button lighting up as it is mentioned. |
| **Projects** (`projects.html`) | A fanned carousel of project covers. Clicking a cover opens a full-screen gallery of every design in that project, with a project description, arrows, a preview strip, keyboard and swipe controls. |
| **About Me** (`about.html`) | Split layout: a fixed photo panel beside my introduction, services, technical skills, education (table), career aspirations and interests. |
| **Planner** (`planner.html`) | Academic task planner: add tasks, mark them completed, delete them, filter by status, with a live progress summary. Tasks are saved in the browser (localStorage). |
| **Contact** (`contact.html`) | Clickable email and phone details, plus a message form with JavaScript validation (no empty fields, valid email format, phone digits only). |

## Built with

- HTML5
- CSS3 (Grid, Flexbox, animations, responsive media queries)
- Vanilla JavaScript (no frameworks)
- Google Fonts (Inter)

## Features

- Black-and-white visual design, consistent across every page
- Works on phones, tablets and desktops
- CSS animations that switch off for visitors who turn off motion in their device settings
- Accessible: keyboard navigation, screen-reader labels and visible focus outlines
- Optimised images (web copies at 800–1200 px wide) for fast loading

## Folder structure

```
student-portfolio/
├── index.html
├── about.html
├── projects.html
├── planner.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   ├── main.js        (menu and footer year, every page)
│   ├── home.js        (welcome audio and button highlights)
│   ├── planner.js     (task planner: add, complete, delete)
│   ├── contact.js     (contact form validation)
│   └── projects.js    (project list, carousel and gallery)
├── images/
│   ├── profile.jpg
│   ├── profile-large.jpg
│   └── gallery/       (one folder per project)
└── media/
    └── welcome.m4a
```

## Adding a project

1. Put web-sized images (about 1200 px wide) in a new folder inside `images/gallery/`.
2. Open `js/projects.js` and copy one `{ ... }` block in the `projects` list.
3. Change its `title`, `folder` and `images`. The first image is the cover.

## Run it locally

Open the folder in VS Code and use the **Live Server** extension (right-click `index.html` → *Open with Live Server*).
