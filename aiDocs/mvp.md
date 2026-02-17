### **Flux Web Demo: MVP Scope**

**Objective:** Validate that users prefer the "Momentum" and "Rest Day" mechanics over traditional "Streak" mechanics.

**1. The User Interface (Single Page)**

- **The Sanctuary (Visual Centerpiece):** A central, calming graphic (e.g., a digital plant or cozy room) that dynamically changes color and brightness based on the user's status.
- **The Momentum Ring:** A circular progress bar wrapped around the Sanctuary. It displays a percentage (e.g., "65% Momentum") rather than a day count.
- **The Task List:** A simple checklist with three placeholder daily habits (e.g., "Drink Water," "Read 10 mins," "Stretch").
- **The "Rest Day" Button:** A prominent, welcoming button placed right below the tasks.

**2. The Interactive Flow**

- **Action 1: Completing Tasks.** As the user clicks the checkboxes, the Momentum Ring smoothly fills up, and the Sanctuary visual becomes brighter and more vibrant.
- **Action 2: The "Fast Forward" Simulation.** A developer button labeled _"Simulate Next Day (Skip Tasks)."_ When clicked, the tasks uncheck, and the Momentum Ring drops slightly (e.g., by 15%), but **does not drop to zero**. The Sanctuary becomes slightly dimmer (a "sleepy" aesthetic) but doesn't show red warning signs or "failed" messages.
- **Action 3: Taking a Rest.** When the user clicks the "Rest Day" button, the tasks are hidden, the Momentum Ring locks in place, and the Sanctuary shifts into a cozy "Night Mode." A supportive message appears: _"Rest is productive too. Your momentum is safe."_

**3. The Call to Action (The Conversion)**

- After the user plays with the simulation (checking off tasks, simulating a missed day, and testing the Rest button), a modal pops up:
- _"Tired of losing your streaks? We're building Flux as a mobile app for gentle productivity. Enter your email to join the waitlist."_

**4. Demo Success Metrics**

- **Interaction Rate:** Do users click the "Rest Day" button?
- **Conversion Rate:** What percentage of users who play the simulation enter their email for the beta waitlist? (Goal: >15%).

---

## 1. Wireframe Architecture (Single-Page App)

The MVP should be a single, focused screen designed for mobile-first viewing, even if it is hosted on the web. The layout is divided into four distinct vertical zones.

### Zone A: The "Sanctuary" (Top Third)

This is the visual anchor of the application. It replaces the traditional "streak number" with an emotional visual.

- **Layout:** A large, rounded card or full-width section at the top.
- **Elements:** \* A central dynamic illustration (e.g., a digital plant, a campfire, or a minimal geometric sun).
- A subtle text greeting: _"Welcome back, let's build some gentle momentum."_

- **Dynamic State Changes:** If momentum is high, the illustration is bright and animated. If momentum is low, the illustration transitions to a dim, "sleepy" aesthetic (e.g., moonlight, closed petals) but never displays error states or "dead" visuals.

### Zone B: The Momentum Ring (Middle)

This is the primary progress indicator.

- **Layout:** Immediately below the Sanctuary.
- **Elements:** \* A horizontal progress bar (or a circular ring if preferred) with rounded edges.
- A simple text readout: _"Current Momentum: 65%."_

- **Interaction:** When a user checks off a task, this bar visibly fills up with a smooth, satisfying animation.

### Zone C: The Task List (Lower Middle)

The functional core of the app. Keep it limited to 3-5 habits for the MVP to prevent cognitive overload.

- **Layout:** A clean, vertical list of actionable items.
- **Elements:**
- Unobtrusive, custom-styled checkboxes.
- Task text (e.g., "Drink water," "Read 10 mins," "Stretch").

- **Interaction:** Tapping a task strikes through the text, fades the opacity to 50%, and instantly triggers the Momentum Ring animation in Zone B.

### Zone D: The Controls & "Rest" Mechanic (Bottom)

This is where the unique value proposition of Flux lives.

- **Layout:** Two buttons anchored to the bottom of the screen.
- **Elements:**
- **Primary Button (The "Rest Day" Toggle):** A soft, pill-shaped button labeled _"Take a Rest Day"_. Clicking this hides the task list, locks the Momentum Ring from decaying, and shifts the Sanctuary (Zone A) into a cozy "Night Mode."
- **Developer/Testing Button:** A smaller text link labeled _"Simulate Next Day (Decay)"_. This is strictly for the MVP demo so testers can see what happens when they fail to log in. Clicking it unchecks all tasks and drops the momentum by a set percentage, proving to the user that they don't lose everything when they miss a day.

---

## 2. The Recommended Tech Stack (2026 Web MVP)

To build this quickly, securely, and with modern standards, you want an architecture that allows you to focus purely on the frontend logic and user experience, outsourcing the backend to managed services.

### Option A: The "Code-First" Stack

If you or your developer want to write custom logic for ultimate flexibility and smooth animations, this is the gold standard for 2026 web MVPs:

- **Frontend Framework:** **Next.js (React)** or **SvelteKit**. Both are meta-frameworks that handle routing and state management effortlessly. SvelteKit is particularly excellent for building highly fluid, complex animations (like your Momentum Ring) with very little overhead.
- **Styling:** **Tailwind CSS**. It allows for rapid, utility-based styling so you can adjust the "Cozy/Night Mode" themes in minutes rather than writing sprawling stylesheets.
- **Database & Auth (Backend-as-a-Service):** **Supabase** or **Firebase**. Both give you a database, user authentication, and data storage right out of the box. Supabase provides a managed PostgreSQL database, which is highly scalable if Flux takes off.
- **AI Integration:** Use **Next.js API Routes** (or edge functions) to securely connect to the **OpenAI API** or **Gemini API**. This will power the "Gentle Nudge" feature without requiring you to build a complex custom backend.
- **Hosting:** **Vercel** or **Netlify**. You connect your GitHub repository, and they automatically host and deploy your web app globally in seconds.

### Option B: The "No-Code / Low-Code" Stack

If you want to validate the product without hiring an engineer or writing traditional code, the no-code ecosystem is incredibly powerful right now:

- **Visual Builder:** **Bubble** or **Webflow**. Bubble is better if you need complex database logic (like calculating a 7-day rolling momentum average). Webflow is better if your primary focus is making the "Sanctuary" animations look stunning and pixel-perfect.
- **Database:** **Airtable** or **Xano**. These act as a visual backend to store your users' tasks and momentum scores.
- **Logic/Automation:** **Zapier** or **Make (Integromat)**. You can use these to connect your visual builder to an AI API to generate your custom user nudges.

---

By keeping the MVP scoped strictly to the web and utilizing either a modern React-based stack or a robust no-code platform, you can have a functional prototype in the hands of beta testers in weeks, rather than months.

Would you like to brainstorm the initial "onboarding flow" for this MVP, specifically how we introduce the user to the concept of momentum instead of streaks?
