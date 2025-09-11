SkillUp Training Website (Jamstack Version)
Live Demo

View Live Website

Project Reflection
Overview

The SkillUp Training website is implemented using Jamstack architecture, highlighting modern web development techniques. It uses Nunjucks as a templating engine and Vite as a bundler. This setup improves performance, security, scalability, and developer experience by separating content, presentation, and functionality.

This project was designed to understand and practice Nunjucks templating and Vite bundling for building fast, modular, and maintainable websites.

Understanding & Usage

Nunjucks (Templating Engine):

Enables reusable HTML templates with includes and inheritance.

Supports variables, loops, conditionals, and modular templates.

In this project, header, footer, and navigation are reused across pages using Nunjucks includes.

Helps maintain clean and DRY code across multiple pages.

Vite (Bundler):

Provides fast development server with live reload.

Bundles JavaScript and CSS into optimized static files for production.

Handles asset paths and module imports efficiently.

In this project, Vite is used to serve templates during development and build a production-ready static site.

Files Created

index.njk – Home page template with hero section, courses, and modal popup.

about.njk – About page template highlighting company strengths and team.

contact.njk – Contact form template with footer.

login.njk – Login form template.

registration.njk – Registration form template with full name, email, and password fields.

vite.config.js – Vite configuration for development and build.

package.json – Project dependencies and scripts.

Step-by-Step Work

Planned website layout and multi-page wireframes.

Created Nunjucks templates for reusable header, footer, and navigation components.

Configured Vite for development server and production build.

Applied custom CSS: gradients, shadows, hover effects, overlays.

Added interactive elements such as modals and linked Login/Registration pages.

Tested responsiveness across desktop, tablet, and mobile.

Tools / Help Used

Nunjucks Documentation – for templating syntax and component reuse.

Vite Documentation – for bundling, live reload, and build optimization.

ChatGPT – assisted with CSS improvements, template structuring, and bundler configuration.

Challenges & Solutions
Challenge	Solution
Reusing header/footer across pages	Created Nunjucks includes for modular templates.
CSS not applying in templates	Configured Vite to handle static CSS correctly.
Page links breaking after build	Used Vite's base path configuration for correct routing.
Modal overlay styling inconsistent	Added consistent CSS overlay for all templates.
Learning & Outcome

Learned how to use Nunjucks for reusable, modular templates.

Practiced configuring Vite for modern web development, including live reload and optimized builds.

Built a Jamstack multi-page website with performance, security, and scalability in mind.

Improved understanding of component reuse, responsive design, and workflow automation.

Time Taken

~4 hours: template setup, Vite configuration, CSS enhancements, linking pages, and testing.
