---
name: generating-clinic-websites
description: Automates the creation of a dental clinic website from the rr dental template. Use when the user asks to "build a new clinic site", "clone the tempate", or "make a website for my dental clinic."
---

# Generating Clinic Websites

## When to use this skill
- When the user asks to spin up a new dental clinic website
- When the user wants to clone the "RR Dental" bento-box template for another client
- When asked to configure a new `clinic-config.json` file for a brand new website.

## Workflow

1.  [ ] **Extract Requirements:** Ask the user 5-10 core discovery questions (Clinic Name, Tagline, Phone, Address, Theme Colors, Services, Team Members).
2.  [ ] **Clone Structure:** Copy the base Next.js/Tailwind folder structure from `/webapp` into a new project directory.
3.  [ ] **Generate Config:** Construct an entirely new `clinic-config.json` mapping the user's answers to the JSON schema.
4.  [ ] **Apply Tokens:** Update `tailwind.config.ts` or `globals.css` with the specific primary and secondary HEX colors provided by the user.
5.  [ ] **Validate Build:** Run `npm run build` in the new folder to ensure no component errors exist with the new config.

## Instructions

- **Do Not Break The Invariants:** The template must remain completely statically hostable on Vercel without a backend CMS. All dynamic content must come from the `clinic-config.json`.
- **Integrations:** Only use Elfsight widgets for Google reviews, Google Maps iframes for location, and Formspree for the contact form. No paid APIs.
- **Micro-Interactions:** Ensure that the generated Next.js code maintains the CSS micro-interactions (e.g., `.hover:-translate-y-1`, `box-shadow`) and scroll animations designed in the master template.

### Example Config Schema to Generate
```json
{
  "business": {
    "name": "Clinic Name",
    "location": { "area": "", "city": "", "country": "", "mapsUrl": "" },
    "contact": { "phone": "", "email": "" }
  },
  "design": {
    "primaryColor": "#hex",
    "secondaryColor": "#hex"
  },
  "services": [
    { "id": "service-id", "name": "Name", "description": "Short", "isCore": true }
  ]
}
```

## Resources
- Link to master data template: `gemini.md` -> Data Schemas
- Master Webapp Folder: `/webapp/`
