# Flux - Guilt-Free Habit Tracking

A web MVP for Flux, a habit tracker that replaces punitive streaks with gentle momentum and rest days.

## Features

- **Momentum Ring**: 7-day rolling average that dims slowly, never zeroes on one missed day
- **Sanctuary**: Visual biome that transitions between active, sleepy, and rest states
- **Rest Day Button**: Freezes momentum, hides tasks, shows supportive message
- **Gentle Nudge**: AI-generated re-engagement messages after 48 hours of inactivity
- **Email Waitlist**: Modal that triggers after user engagement

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **Styling**: Tailwind CSS with custom "cozy game" color palette
- **Animations**: Framer Motion
- **AI**: OpenAI API (GPT-4o-mini)
- **Data**: localStorage + JSON file for email collection

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   Copy `.env.example` to `.env.local` and add your OpenAI API key:
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` and replace `your_openai_api_key_here` with your actual OpenAI API key.

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
/app                  # Next.js App Router pages
  /api               # API routes
    /gentle-nudge    # OpenAI integration
    /waitlist        # Email collection
  page.tsx           # Main application page
  layout.tsx         # Root layout
  globals.css        # Global styles

/components          # React components
  /zones             # Main UI zones (A, B, C, D)
    Sanctuary.tsx    # Visual centerpiece
    MomentumRing.tsx # Progress indicator
    TaskList.tsx     # Task management
    Controls.tsx     # Rest day & simulation
  EmailModal.tsx     # Waitlist capture
  GentleNudge.tsx    # AI re-engagement

/lib                 # Utilities and logic
  /momentum          # Momentum calculations
  AppContext.tsx     # React Context state
  storage.ts         # localStorage utilities

/types               # TypeScript definitions
/hooks               # Custom React hooks
/public/assets       # Static assets
/data                # Email storage (gitignored)
```

## Core Mechanics

### Momentum System
- Completing all tasks: +20% momentum
- Completing half: +10% momentum
- Missing a day: -15% momentum
- Rest day: 0% change (frozen)
- Takes 3-4 days of inactivity to fully deplete

### Sanctuary States
- **Active** (≥60% momentum): Bright vibrant sun with animated rays
- **Sleepy** (<60% momentum): Dim, calm sun with closed eyes
- **Rest** (rest day active): Cozy moon with twinkling stars

### Triggers
- **Email Modal**: Shows after 2 minutes OR 8 interactions
- **Gentle Nudge**: Shows if user hasn't visited in 48 hours

## Development Features

- **Simulate Next Day**: Test momentum decay without waiting
- **Reset Simulation**: Clear all data and start fresh
- **Day Counter**: Track simulation progress

## Color Palette

- **Active State**: Yellow (#FCD34D), Orange (#FB923C), Green (#86EFAC)
- **Sleepy State**: Blue (#93C5FD), Purple (#C4B5FD), Gray (#D1D5DB)
- **Rest Mode**: Navy (#1E3A8A), Deep Blue (#1E40AF), Gold (#FBBF24)

## Building for Production

```bash
npm run build
npm start
```

## Deployment

This project is configured for Vercel deployment:

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

## License

MIT
