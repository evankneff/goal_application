# Product Requirements Document (PRD)

**Project Name:** Flux
**Version:** 1.0 (MVP)
**Status:** Draft
**Target Platform:** Mobile (iOS/Android)
**Primary Goal:** To maximize **Day-30 Retention** by replacing punitive "streak" mechanics with resilience-based "rhythm" mechanics.

---

## 1. Executive Summary

**Flux** is a gamified habit tracker that treats consistency as a rhythm, not a chain. Unlike competitors that punish users for missing a day (broken streaks, dying avatars), Flux focuses on **resilience**. It uses a "rolling momentum" score and a specialized "Rest Day" mechanic to help users recover from lapses without shame. The app gamifies life by cultivating a digital "Sanctuary" that changes aesthetically based on the user's focus, but never dies or decays.

## 2. Problem Statement

- **The User Pain:** Users want to build habits but are discouraged by the rigidity of current apps. When they miss a day due to illness or life events, their "streak" resets to zero. This triggers the "What-the-hell effect" (psychological collapse), leading to immediate churn.
- **The Market Gap:** Current apps are either too boring (Todoist), too punitive (Forest/Habitica), or too complex (Notion). There is no dominant player for "Guilt-Free Gamification."

## 3. Target Audience

- **Primary:** "The Burnt-Out Perfectionist" (Gen Z/Millennials, 18–35). They have tried every app. They are hard on themselves. They need a tool that is kind.
- **Secondary:** Neurodivergent Users (ADHD). They struggle with object permanence and rigid schedules. They need novelty and forgiveness.

---

## 4. Product Principles

1. **Compassion Over Punishment:** We never show red "X" marks. We never delete progress. A missed day is just a pause, not a reset.
2. **Rhythm Over Streaks:** Life is non-linear. We track "Weekly Rhythm" (e.g., 5/7 days) rather than "Current Streak" (14 days in a row).
3. **Cosmetic Progression:** The user’s environment evolves to reflect their journey. It can become "quiet" or "sleepy" if they are inactive, but it never becomes "dead" or "ugly."

---

## 5. Core Feature Specifications (MVP)

### 5.1. The Core Mechanic: "The Momentum Ring"

Instead of a streak counter (linear number), the home screen features a **Momentum Ring** (a visual circle or fluid animation).

- **Function:** The ring fills up as tasks are completed.
- **The "Rolling" Math:** It calculates a 7-day rolling average.
- **The Anti-Churn Logic:** If a user misses one day, the ring dims slightly but does _not_ empty. It takes 3-4 days of total inactivity for the ring to fully deplete. This gives the user a "grace period" to jump back in and refill the ring quickly.

### 5.2. The Gamification: "The Sanctuary"

The user oversees a digital biome (e.g., a floating island, a cozy cabin, or a terrarium).

- **Dynamic Backgrounds:**
- _High Activity:_ The Sanctuary is bright, animated, with active elements (birds flying, fire crackling).
- _Low Activity:_ The Sanctuary enters "Night Mode" (stars, quiet crickets, calm vibes). It is _restful_, not punitive.

- **Asset Unlocks:** Completing habits earns "Sparks" (currency). Sparks are used to buy decorations (rare plants, furniture, ambient lo-fi music tracks).

### 5.3. The "Life Happens" Button (Crucial Differentiator)

A prominent feature allowing users to declare a status for the day.

- **Options:** "Active Mode" (Standard) or "Rest Mode" (Sick, Vacation, Mental Health Day).
- **Logic:** Activating "Rest Mode" freezes the Momentum Ring. The user keeps their "Sparks." The app encourages them: _"Rest is productive too. See you tomorrow."_

### 5.4. The "Gentle Nudge" AI System

Using a lightweight LLM integration to replace standard push notifications.

- **Trigger:** User hasn't opened the app in 48 hours.
- **Old Way (Competitors):** "You're losing your streak! Log in now!"
- **Flux Way:** "Hey [Name], the Sanctuary is quiet today. Want to just check off one small thing, or should we mark today as a Rest Day?"
- **Value:** Offers a binary choice (Do one small thing OR Rest), reducing decision paralysis.

---

## 6. User Flows

### The "Re-Engagement" Flow (The most critical flow)

1. **Scenario:** User opens the app after missing 4 days.
2. **System Check:** Detects absence.
3. **UI Display:** No "Failed" screen. No "Streak Reset" popup.
4. **Prompt:** "Welcome back! The Sanctuary missed you. We paused your momentum while you were away. Want to do a quick 2-minute 'Warm Up' task to get the lights back on?"
5. **Action:** User checks off _one_ easy task (e.g., "Breathe for 1 minute").
6. **Reward:** The Sanctuary immediately brightens. Momentum is restored to ~50% (not 0%).

---

## 7. Technical & Design Requirements

- **Visual Style:** "Cozy Game" aesthetic. Soft palettes, rounded corners, lo-fi/chill-hop audio cues. Think _Animal Crossing_ meets _Headspace_.
- **Tech Stack (Recommendation):**
- _Frontend:_ **Flutter** (Google) or **React Native**. Great for fluid animations (vital for the Momentum Ring).
- _Backend:_ **Firebase** (easiest for real-time database and auth).
- _AI:_ OpenAI API (GPT-4o-mini) or Gemini Flash (low cost/low latency) for generating the "Gentle Nudge" text.

---

## 8. Success Metrics (KPIs)

- **Primary:** **Day-30 Retention Rate**. (Goal: >25%, beating the industry avg of ~10%).
- **Secondary:** **"Resurrection Rate"** (Percentage of users who return after a 3+ day absence and log a task).
- **Monetization:** Conversion rate to "Flux Premium" (Cosmetics & Unlimited "Rest Mode" customizations).

---

## 9. Monetization Strategy (Freemium)

- **Free Tier:** Unlimited habits, "Momentum Ring" mechanic, Standard Sanctuary (Forest biome), Basic "Rest Mode."
- **Premium ($4.99/mo):**
- **Themes:** Unlock "Cyberpunk City," "Deep Sea," "Cloud Castle" Sanctuaries.
- **Data:** "Rhythm Analytics" (See which days of the week you are most productive).
- **Customization:** Custom sounds and app icons.

---

### Why this PRD Wins:

1. **It solves the Churn Cliff:** By removing the "Streak Reset," you remove the reason people quit.
2. **It captures the Zeitgeist:** "Soft Life" and "Cozy Gaming" are massive trends right now.
3. **It is MVP-feasible:** You don't need complex RPG battle mechanics (like Habitica). You just need a beautiful visual layer on top of a logic database.
