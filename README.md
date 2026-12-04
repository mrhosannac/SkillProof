# SkillProof Naija

Here is your master prompt. Copy and paste this entire thing into Lovable:

Build a web app called SkillProof — an AI-powered career tool designed specifically for Nigerian students and fresh graduates.

Goal of the app: Help Nigerian youth assess their skills, discover what employers want, get a personalized skill gap report, generate a professional CV, and practice mock interviews — all in one place.

Pages & Features to Build:

1. Landing Page

App name: SkillProof

Tagline: "Turn your skills into opportunities"

Short description: "SkillProof helps Nigerian students and graduates assess their skills, close their gaps, and land jobs — powered by AI"

A bold CTA button: "Get Started — It's Free"

Clean, modern design. Use green and white as primary colors (reflecting Nigerian identity)

Mobile responsive

2. Onboarding Form

Ask the user: Full name, field of interest (dropdown: Tech, Business, Creative, Healthcare, Education), current level (Student, Fresh Graduate, 1-2 years experience), and top 3 skills they have (free text)

3. Skills Quiz Page

10 multiple choice questions that test practical knowledge based on their chosen field

Progress bar showing question 1 of 10

Clean card-based design, one question at a time

4. AI Results Page

After the quiz, display an AI-generated report with three sections:

Your Skill Score — a score out of 100 with a short summary

Skill Gap Analysis — what skills employers in their field are looking for vs. what they currently have

Learning Roadmap — 3 free resources they can use to close each gap (prioritize free Nigerian and global platforms like 3MTT, Coursera, YouTube)

Use card components and icons to make the results visually clear

5. CV Generator Page

Use the user's onboarding data and quiz results to auto-generate a clean, professional CV

CV should include: Name, Skills Summary, Education section (user fills in), Work/Project Experience (user fills in), and an AI-written personal statement

Add a "Download CV as PDF" button

Add a "Copy to Clipboard" button

6. Mock Interview Page

A clean chat interface

AI acts as a Nigerian recruiter and asks 5 role-specific interview questions one at a time

After each answer the user types, AI gives brief feedback: what was good, what to improve

At the end, AI gives an overall interview readiness score out of 10

7. Dashboard (after completing all steps)

Shows the user's name, skill score, CV status, and interview score in a clean summary card

A "Share Your Profile" button that generates a shareable link to their SkillProof profile

Design Requirements:

Primary colors: Green (#008751) and White, with light grey backgrounds

Font: Clean sans-serif (Inter or Poppins) or Century Gothic

Mobile-first and fully responsive

Simple, friendly UI — designed for users who may not be very tech-savvy

Use icons throughout to make navigation intuitive

AI Integration:

Use Claude API (claude-sonnet) for all AI features: quiz evaluation, skill gap analysis, learning roadmap, CV personal statement generation, and mock interview

All AI responses should be friendly, encouraging, and written in simple English appropriate for Nigerian users

Where possible, reference Nigerian-specific context (e.g. mention NYSC, Nigerian employers, local platforms)

Additional Notes:

App should work well on low-end Android phones

No login required to get started — keep friction as low as possible

Add a footer with: "Built by a Obinna Hosanna Chinaecherem"

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://skillproof-intl.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/f05c179b-91b4-4d8a-9baf-c84d2d8a22e8).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
