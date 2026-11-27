# Neha Halder — Developer Portfolio (v2.0)

Modern editorial developer portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **React Router**, **GSAP + ScrollTrigger**, **Lenis**, and **Lucide React**.

---

## 1. Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## 2. How to Add Your Hero Portrait & Visual Assets

The portfolio uses a `SmartImage` fallback loader (`src/components/SmartImage/SmartImage.tsx`), so dropping your real images into `public/` automatically replaces the built-in SVG placeholders without changing any React code.

### A. Transparent Homepage Hero Portrait
1. Remove the background from your portrait (keep crisp edges, PNG or WebP with transparency).
2. Recommended size: **800px–1000px wide**, `< 150 KB` `.webp` (or `.png`).
3. Save it as:
   - `public/images/hero-portrait.webp` *(checked first)*, **or**
   - `public/images/hero-portrait.png` *(checked second)*
4. The portrait automatically renders **in front (`z-20`)** of the oversized `DEVELOPER / NEHA HALDER` background typography (`z-10`) with GSAP entrance + subtle desktop scroll parallax.

### B. About / Introduction Portrait
Save your portrait or workspace photo as:
- `public/images/about-portrait.webp`, `.jpg`, or `.png`

### C. Project Screenshots
Save `16:10` landscape screenshots (`~1200×750`) into `public/projects/`:
- `public/projects/disaster-relief.webp`
- `public/projects/civic-black-swan.webp`
- `public/projects/ai-attendance.webp`

Or update any project's `thumbnail` and `screenshots` array in `src/data/projects.ts`.

### D. Resume PDF
1. Save your PDF as `public/resume/Neha_Halder_Resume.pdf`.
2. Open `src/data/profile.ts` and change:
   ```ts
   resumeReady: true,
   ```

---

## 3. How to Put Your Real Data Manually

All editable content lives cleanly inside `src/data/`:

| File | What to Edit |
| :--- | :--- |
| `src/data/profile.ts` | Introduction bio, About story, verified quick stats, availability status, email, GitHub/LinkedIn URLs, and Formspree/Web3Forms key |
| `src/data/projects.ts` | Project status (`Completed` / `In Progress`), descriptions, tech stack, GitHub/demo links, and 15-section case studies |
| `src/data/skills.ts` | Only technologies you have actually learned + honest level labels |
| `src/data/achievements.ts` | 3 sections: Education + CGPA (`9.37`), Hackathons (`SIH`, `ISRO`, `Arduino`), and Certifications (with demo examples to edit) |
| `src/data/navigation.ts` | Primary navigation links |

---

## 4. Enable Real Contact Form Delivery

In `src/data/profile.ts`, set **one** of:
- `formspreeEndpoint: 'https://formspree.io/f/your_form_id'` (from [formspree.io](https://formspree.io))
- `web3formsAccessKey: 'your-access-key'` (from [web3forms.com](https://web3forms.com))

The form already includes client-side validation, loading/success/error states, and a hidden honeypot field for spam protection.

