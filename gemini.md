# The Project Constitution (RR Dental Clinic)

## Data Schemas: The Master Template (`clinic-config.json`)
The application is entirely driven by a single JSON configuration file. It separates global business information, design tokens, and modular section content.

```json
{
  "business": {
    "name": "Clinic Name",
    "tagline": "Short tagline",
    "location": { "area": "", "city": "", "country": "", "mapsUrl": "" },
    "contact": { "phone": "", "whatsapp": "", "email": "" }
  },
  "design": {
    "theme": "light|dark",
    "primaryColor": "#hex",
    "secondaryColor": "#hex"
  },
  "hero": {
    "eyebrow": "Region/Niche",
    "title": "Main H1 Headline",
    "subtitle": "Value proposition paragraph",
    "ctaLabel": "Action button text"
  },
  "services": [
    { "id": "service-id", "name": "Service Name", "description": "Short description", "isCore": true }
  ],
  "team": [
    { "name": "Dr. Name", "role": "Dentist", "bio": "Background info", "specialties": ["tag1", "tag2"] }
  ],
  "testimonials": {
    "heading": "Why choose us",
    "enabledProviders": ["google_reviews", "lybrate", "practo"],
    "highlights": [
      { "metric": "10+ Years", "description": "Experience" }
    ]
  },
  "faq": [
    { "question": "Question text?", "answer": "Answer text." }
  ],
  "chatbot": {
    "greeting": "Hi! I'm the virtual assistant for [Clinic]. How can I help you today?",
    "tone": "empathetic, human-like, professional, minimalistic"
  },
  "form": {
    "submitEndpoint": "e.g., Formspree URL",
    "successMessage": "Thank you..."
  }
}
```

## Behavioral Rules
1. **Trust & Credibility**: The UI, copywriting, and chatbot must maintain absolute professionalism to establish trust (family-friendly, empathetic). No dark patterns.
2. **Ease of Contact**: Every UI flow should subtly encourage reaching out via a form or the chatbot.

## Architectural Invariants
1. **Config-Driven**: The core site data must not be hardcoded into the component logic. It must pull from a single configuration file/data structure to allow easy templating for other clinics.
2. **Static/Edge Hosting**: Built for Vercel. No traditional backend CMS or database.
3. **Integrations**: Only free APIs/widgets (Google Reviews, Lybrate, Practo, Maps) are permitted.
