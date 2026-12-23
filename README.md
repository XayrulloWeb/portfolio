<div align="center">

# Developer Portfolio — React Edition
**An earlier portfolio website with animated navigation, case studies and contact pages**

![React](https://img.shields.io/badge/React-18-20232A?logo=react&logoColor=61DAFB) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=000) ![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?logo=bootstrap&logoColor=white)

</div>

## Overview

A React portfolio implementation featuring an animated landing page, about and team pages, project detail routes, visual effects and an email contact form. The project uses Create React App and React Router.

| Feature | Implementation |
| --- | --- |
| Navigation | React Router and page transitions |
| Projects | Portfolio listing and detail views |
| Team | Team listing and member pages |
| Visuals | Motion, WebGL backgrounds and device showcases |
| Contact | EmailJS-based message form |

## Getting started

```bash
npm ci
npm start
```

Open [localhost:3000](http://localhost:3000).

| Command | Description |
| --- | --- |
| `npm run build` | Compile the application into `build/` |
| `npm test` | Start the Create React App test runner |

The repository also defines deployment scripts; they are not required for development. Review the target hosting configuration before running a deployment command.

## Structure

```text
src/
  app/         Application and route definitions
  back/        Animated backgrounds
  components/ Reusable interface components
  hooks/       Shared UI hooks
  pages/       Page-level views
```

See [route definitions](src/app/routes.js) and [site content configuration](src/content_option.js). The contact form depends on a configured EmailJS service. Verify your own service configuration and set up domain restrictions before using it; do not submit test messages to someone else's live inbox.

## Author

[XayrulloWeb](https://github.com/XayrulloWeb) · [Bluesky](https://bsky.app/profile/Xayrullo) · [Instagram](https://instagram.com/xayrullo01_02)

See the repository's [LICENSE](LICENSE) for its existing license terms.
