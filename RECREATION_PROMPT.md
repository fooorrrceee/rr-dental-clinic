# RR Dental Speciality Clinic Website - Complete Recreation Prompt

Use this prompt to recreate the website in Lovable, Google AI Studio, or any AI website builder.

---

## Project Overview

**Project Name:** RR Dental Speciality Clinic Website  
**Type:** Single-page dental clinic website with AI chatbot  
**Core Functionality:** Patient acquisition through contact forms and AI-powered conversational chatbot  
**Target Users:** Patients seeking dental care in Coimbatore, India (primarily pediatric and family dentistry)

---

## Technology Stack

- **Framework:** Next.js 16
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **AI Chatbot:** Vercel AI SDK (@ai-sdk/google, @ai-sdk/react, ai package) with Google Gemini
- **Contact Form:** Formspree (free tier)
- **Icons:** Lucide React
- **Hosting:** Vercel (static/edge)

---

## Design System

### Color Palette
- Primary: `#5C89C1` (soft blue)
- Secondary/Background: `#FAFAF9` (warm white)
- Text: Dark grays (#1F2937, #6B7280)
- Accent: Blue-600 for CTAs

### Typography
- Font: Open Sans (Google Fonts)
- Headings: Bold, tracking-tight
- Body: 18px+ for readability
- Mobile-first responsive design

### Layout
- Single page with smooth scroll navigation
- Sticky navbar with "Book Now" CTA
- Sections: Hero → Services → Gallery → Video Tour → Team → Testimonials → FAQ → Contact
- Generous whitespace (py-20)
- Rounded corners (rounded-3xl, rounded-2xl)
- Subtle shadows and hover effects

---

## Configuration-Driven Architecture

**All content is driven by `clinic-config.json`** - never hardcode business data.

```json
{
  "business": {
    "name": "RR Dental Speciality Clinic",
    "tagline": "Pediatric & Speciality Dental Clinic",
    "location": { "area": "R.S.Puram", "city": "Coimbatore", "country": "India", "mapsUrl": "..." },
    "contact": { "phone": "+91 95858 22338", "whatsapp": "+91 95858 22338", "email": "thiruprostho@hotmail.com" }
  },
  "design": { "theme": "light", "primaryColor": "#5C89C1", "secondaryColor": "#FAFAF9" },
  "hero": { "eyebrow": "...", "title": "...", "subtitle": "...", "ctaLabel": "Book an Appointment" },
  "services": [
    { "id": "child-dentistry", "name": "Child Dentistry", "description": "...", "isCore": true },
    { "id": "orthodontics", "name": "Orthodontics", "description": "...", "isCore": true },
    { "id": "root-canal", "name": "Root Canal Treatment", "description": "...", "isCore": true },
    { "id": "implants", "name": "Dental Implants", "description": "...", "isCore": true },
    { "id": "crowns-bridges", "name": "Crowns and Bridges", "description": "...", "isCore": false },
    { "id": "dentures", "name": "Dentures", "description": "...", "isCore": false },
    { "id": "maxillofacial", "name": "Maxillofacial Prosthesis", "description": "...", "isCore": false },
    { "id": "tmj", "name": "TMJ Treatment", "description": "...", "isCore": false }
  ],
  "team": [
    { "name": "Prof. Dr. V.R.Thirumurthy M.D.S.", "role": "Consultant Prosthodontist", "bio": "...", "specialties": ["Prosthodontics", "Maxillofacial Prosthesis", "Dental Implants"] },
    { "name": "Prof. Dr. S.Karthikeyani M.D.S.", "role": "Consultant Pedodontist", "bio": "...", "specialties": ["Child Dentistry", "Pedodontics"] }
  ],
  "testimonials": {
    "heading": "Why patients trust us",
    "highlights": [
      { "metric": "25+ Years", "description": "Of combined excellence and clinical experience." },
      { "metric": "All Specialities", "description": "All speciality treatments with consultant experts." },
      { "metric": "Modern Care", "description": "State-of-the-art technology and comfortable ambience." }
    ]
  },
  "faq": [
    { "question": "What is dentistry?", "answer": "..." },
    { "question": "What is a cavity?", "answer": "..." },
    { "question": "At what age should I start taking my child to see the dentist?", "answer": "..." }
  ],
  "chatbot": { "greeting": "...", "tone": "empathetic, professional, family-friendly, trust-building" },
  "form": { "submitEndpoint": "https://formspree.io/f/mreaejlq", "successMessage": "..." },
  "widgets": { "googleReviews": "YOUR_WIDGET_ID", "practo": "YOUR_WIDGET_ID", "lybrate": "YOUR_WIDGET_ID" }
}
```

---

## Component Details

### 1. Navbar (sticky)
- Logo (business name + tagline)
- Navigation links: Services, Team, FAQ
- "Book Now" CTA button (calls phone number)
- Uses `config.business` data

### 2. Hero Section
- Eyebrow text (specialty/niche)
- Main headline
- Subtitle (value proposition)
- CTA button linking to contact section
- Placeholder for clinic image

### 3. Services Grid
- Bento grid layout
- Core services highlighted (isCore: true)
- Each service: icon, name, description
- Hover effects with subtle lift

### 4. Gallery (Before/After)
- Two-image comparison slider
- Labels: "Before" and "After"
- Placeholders for real clinic photos

### 5. Video Tour
- Video embed placeholder
- Play button overlay
- Clinic tour content area

### 6. Team/Doctors
- Doctor photo (placeholder or real)
- Name, role, bio
- Specialties list
- Two doctors: Prosthodontist + Pedodontist

### 7. Testimonials
- Three highlight cards (metrics)
- "Why patients trust us" heading
- Three widget placeholders for:
  - Google Reviews (Elfsight)
  - Practo (Elfsight)
  - Lybrate (Elfsight)

### 8. FAQ Accordion
- Expandable/collapsible questions
- Dental-related Q&As
- Accessible (keyboard navigation)

### 9. Contact Section
- Contact form (Formspree):
  - Name input
  - Phone input
  - Email input (optional)
  - Message textarea
  - Submit button
- Success message after submission
- Google Maps embed (iframe)
- Contact info: phone, email, address
- WhatsApp link

### 10. Chatbot (AI-powered)
- Floating button (bottom-right)
- Notification bubble after 5 seconds
- Opens chat modal on click
- AI concierge using Google Gemini
- System prompt: empathetic, professional, family-friendly
- **Lead capture flow:**
  - Collects: name, phone, query
  - Confirms details with user
  - Submits to Formspree via tool call
- Shows success message after submission
- Streaming responses

---

## API Route: /api/chat

**Purpose:** Handle chatbot conversations with Gemini

```typescript
// Key features:
// - System prompt from config.chatbot
// - Tool: submitEnquiry (calls Formspree)
// - Uses streamText for streaming responses
// - Google Gemini model: gemini-1.5-flash
```

**Environment Variable Required:**
- `GOOGLE_GENERATIVE_AI_API_KEY` (Gemini API key)

---

## Animations & Micro-interactions

- **Scroll reveal:** Fade-up animations on section entry
- **Button hover:** Scale up, lift with shadow
- **Card hover:** Lift effect, border reveal
- **Chatbot:** Smooth open/close transitions
- **FAQ:** Accordion expand/collapse
- Use CSS transforms for GPU acceleration

---

## Required Environment Variables

```
GOOGLE_GENERATIVE_AI_API_KEY=your-gemini-api-key
```

---

## How to Recreate

1. **Initialize project:**
   ```bash
   npx create-next-app@latest rr-dental --typescript --tailwind --eslint
   cd rr-dental
   npm install @ai-sdk/google @ai-sdk/react ai lucide-react
   ```

2. **Create `clinic-config.json`** with the schema above, filling in your clinic details

3. **Create components** for each section, reading from `clinic-config.json`

4. **Set up the chatbot:**
   - Create `/api/chat/route.ts` with the AI SDK code
   - Create `Chatbot.tsx` component using useChat hook
   - Add environment variable

5. **Configure contact form:**
   - Create Formspree form, get ID
   - Update `form.submitEndpoint` in config

6. **Add Elfsight widgets** (optional):
   - Create widgets at elfsight.com
   - Add widget IDs to config

7. **Deploy to Vercel:**
   - Push to GitHub
   - Import in Vercel
   - Add environment variables

---

## File Structure

```
rr-dental/
├── clinic-config.json          # All business data
├── .env                       # API keys
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout (Navbar + Chatbot + Footer)
│   │   ├── page.tsx           # Main page (imports all sections)
│   │   ├── globals.css        # Tailwind + custom styles
│   │   └── api/chat/route.ts # Chatbot API
│   └── components/
│       ├── Navbar.tsx
│       ├── Hero.tsx
│       ├── Services.tsx
│       ├── Gallery.tsx
│       ├── VideoTour.tsx
│       ├── Team.tsx
│       ├── Testimonials.tsx
│       ├── FAQ.tsx
│       ├── Contact.tsx
│       └── Chatbot.tsx
└── public/
    └── logo.png
```

---

## Key Implementation Notes

1. **AI SDK v6 Compatibility:** Use `transport: new DefaultChatTransport({ api: '/api/chat' })` for useChat
2. **Message Format:** In AI SDK v6, messages use `parts` array with `{ type: 'text', text: '...' }` structure
3. **Tool Definition:** Use `inputSchema` (not `parameters`) with Zod for tool definitions
4. **Tailwind 4:** Uses CSS-based configuration, not tailwind.config.js
5. **All data externalized:** Never hardcode clinic info - always use config

---

## Customization for Different Clinics

To create a new clinic website:
1. Copy the project structure
2. Update `clinic-config.json` with new clinic details
3. Update colors in config (primaryColor, secondaryColor)
4. Replace image placeholders with real photos
5. Connect new Formspree form
6. Add new Elfsight widget IDs (or remove widget section)
7. Deploy with new API keys

The entire site is driven by configuration - no code changes needed for content updates.
