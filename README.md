# Rovic L. Maislim — Portfolio

A responsive personal portfolio for Rovic L. Maislim, an IT graduate interested in video editing, graphic design, AI-assisted creative tools, and web development.

**Current version: 1.0.1**

## About the site

The portfolio includes an introduction, skills, personal interests and professional goals, projects and achievements, educational background, experience, a project portfolio, and a contact form.

## Built with

- HTML
- CSS
- JavaScript
- EmailJS for contact form submissions

## Run locally

Open this folder in Visual Studio Code and run `index.html` with the Live Server extension. A local web server is recommended for the contact form and external assets.

## Contact form

The contact form uses the EmailJS browser SDK. Its Service ID, Template ID, and Public Key are configured in `script.js`. The EmailJS template should use these variables:

- `{{user_name}}`
- `{{user_email}}`
- `{{message}}`

Set the template's recipient to `20232236@nbsc.edu.ph` and its Reply-To field to `{{user_email}}` in the EmailJS dashboard.

## Images and documents

The `images` folder contains the profile photo, school logos, and downloadable CV used by the site.
