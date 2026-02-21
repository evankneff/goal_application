# Flux MVP - Architecture Overview

## Application Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         User Browser                             │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                     app/page.tsx                            │ │
│  │              (Main Application Component)                   │ │
│  │                                                             │ │
│  │  ┌──────────────────────────────────────────────────────┐  │ │
│  │  │            AppProvider (Context)                      │  │ │
│  │  │       ┌─────────────────────────────┐                │  │ │
│  │  │       │   Global State (AppState)    │                │  │ │
│  │  │       │  - tasks                     │                │  │ │
│  │  │       │  - momentum                  │                │  │ │
│  │  │       │  - sanctuaryState            │                │  │ │
│  │  │       │  - isRestDay                 │                │  │ │
│  │  │       │  - currentDay                │                │  │ │
│  │  │       │  - interactionCount          │                │  │ │
│  │  │       └─────────────────────────────┘                │  │ │
│  │  │                    ↓                                  │  │ │
│  │  │       ┌─────────────────────────────┐                │  │ │
│  │  │       │   Context Actions           │                │  │ │
│  │  │       │  - toggleTask()             │                │  │ │
│  │  │       │  - toggleRestDay()          │                │  │ │
│  │  │       │  - simulateDay()            │                │  │ │
│  │  │       │  - resetSimulation()        │                │  │ │
│  │  │       └─────────────────────────────┘                │  │ │
│  │  └──────────────────────────────────────────────────────┘  │ │
│  │                           ↓                                 │ │
│  │  ┌──────────────────────────────────────────────────────┐  │ │
│  │  │              UI Components (Zones)                    │  │ │
│  │  │                                                       │  │ │
│  │  │  Zone A: Sanctuary (SVG animations)                  │  │ │
│  │  │  Zone B: MomentumRing (circular progress)            │  │ │
│  │  │  Zone C: TaskList (interactive checkboxes)           │  │ │
│  │  │  Zone D: Controls (buttons + dev tools)              │  │ │
│  │  │                                                       │  │ │
│  │  │  Modals:                                              │  │ │
│  │  │  - EmailModal (waitlist capture)                     │  │ │
│  │  │  - GentleNudge (AI re-engagement)                    │  │ │
│  │  │  - DevTools (testing utilities)                      │  │ │
│  │  └──────────────────────────────────────────────────────┘  │ │
│  └────────────────────────────────────────────────────────────┘ │
│                           ↕                                      │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                    localStorage                             │ │
│  │  - Persists AppState automatically                         │ │
│  │  - Loads on page mount                                     │ │
│  └────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              ↕
┌─────────────────────────────────────────────────────────────────┐
│                      Next.js Server                              │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                 API Routes                                  │ │
│  │                                                             │ │
│  │  POST /api/waitlist                                         │ │
│  │  ├─ Validate email                                          │ │
│  │  ├─ Rate limiting (3/min per IP)                            │ │
│  │  ├─ Check duplicates                                        │ │
│  │  └─ Save to data/emails.json                                │ │
│  │                                                             │ │
│  │  GET /api/gentle-nudge                                      │ │
│  │  ├─ Check for OpenAI API key                                │ │
│  │  ├─ Call OpenAI API (GPT-4o-mini)                           │ │
│  │  ├─ Generate supportive message                             │ │
│  │  └─ Return message (or fallback)                            │ │
│  └────────────────────────────────────────────────────────────┘ │
│                           ↓                                      │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                File System Storage                          │ │
│  │  data/emails.json - Waitlist emails                         │ │
│  └────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              ↕
┌─────────────────────────────────────────────────────────────────┐
│                    External Services                             │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │               OpenAI API (GPT-4o-mini)                      │ │
│  │  - Generates gentle nudge messages                          │ │
│  │  - Fallback handling if unavailable                         │ │
│  └────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

## Component Hierarchy

```
app/page.tsx
└── AppProvider (Context)
    ├── Sanctuary (Zone A)
    │   ├── ActiveSun (SVG)
    │   ├── SleepySun (SVG)
    │   └── RestMoon (SVG)
    │
    ├── MomentumRing (Zone B)
    │   ├── Progress Circle (SVG)
    │   ├── Percentage Display
    │   └── Status Message
    │
    ├── TaskList (Zone C)
    │   └── Task Items × 3
    │       ├── Custom Checkbox
    │       ├── Task Text
    │       └── Completion Icon
    │
    ├── Controls (Zone D)
    │   ├── Rest Day Button
    │   ├── Simulate Day Button
    │   ├── Reset Button
    │   └── Instructions Panel
    │
    ├── EmailModal
    │   ├── Email Form
    │   ├── Validation
    │   └── Success State
    │
    ├── GentleNudge
    │   ├── AI Message
    │   └── Action Buttons × 2
    │
    └── DevTools
        ├── Trigger Buttons
        └── Reset Functions
```

## Data Flow

### 1. Task Completion Flow
```
User clicks checkbox
    ↓
toggleTask(taskId)
    ↓
Update tasks array in state
    ↓
Recalculate momentum (calculations.ts)
    ↓
Determine sanctuary state
    ↓
Update AppState
    ↓
Save to localStorage
    ↓
UI re-renders with animations
```

### 2. Rest Day Flow
```
User clicks "Take a Rest Day"
    ↓
toggleRestDay()
    ↓
Toggle isRestDay boolean
    ↓
Update sanctuary state to 'rest'
    ↓
Hide task list
    ↓
Freeze momentum
    ↓
Show supportive message
    ↓
Save to localStorage
```

### 3. Simulation Flow
```
User clicks "Simulate Next Day"
    ↓
simulateDay()
    ↓
Save current day to history
    ↓
Calculate momentum change
    ↓
Apply decay if no tasks completed
    ↓
Reset all tasks to unchecked
    ↓
Increment day counter
    ↓
Update sanctuary state
    ↓
Save to localStorage
    ↓
UI re-renders
```

### 4. Email Submission Flow
```
User enters email + clicks submit
    ↓
Validate email format (client-side)
    ↓
POST /api/waitlist
    ↓
Server validates email
    ↓
Check rate limiting
    ↓
Check for duplicates
    ↓
Append to emails.json
    ↓
Return success response
    ↓
Show success animation
    ↓
Mark emailSubmitted in state
    ↓
Close modal after delay
```

### 5. Gentle Nudge Flow
```
User inactive for 48+ hours (or manual trigger)
    ↓
shouldShowNudge() returns true
    ↓
Open GentleNudge modal
    ↓
GET /api/gentle-nudge
    ↓
Check for OpenAI API key
    ↓
If key exists:
    Call OpenAI API with prompt
    Generate supportive message
Else:
    Return fallback message
    ↓
Display message + action buttons
    ↓
User chooses action:
    - "Do one thing" → Close modal, scroll to tasks
    - "Rest day" → Activate rest mode
```

## State Management Architecture

### AppContext (React Context API)

**Why Context?**
- Single-page application
- Multiple components need shared state
- Avoids prop drilling
- Simpler than Redux for this scope

**State Structure:**
```typescript
interface AppState {
  tasks: Task[];              // Array of 3 tasks
  momentum: number;            // 0-100 percentage
  sanctuaryState: SanctuaryState; // 'active' | 'sleepy' | 'rest'
  isRestDay: boolean;          // Rest mode toggle
  currentDay: number;          // Simulation day counter
  lastVisit: string | null;   // ISO timestamp
  emailSubmitted: boolean;     // Waitlist status
  interactionCount: number;    // For modal triggers
  sessionStartTime: number;    // Epoch time
}
```

**Actions:**
- `toggleTask(id)` - Toggle task completion
- `toggleRestDay()` - Enable/disable rest mode
- `simulateDay()` - Advance to next day
- `resetSimulation()` - Clear all data
- `incrementInteraction()` - Track user engagement
- `markEmailSubmitted()` - Mark waitlist joined

## Persistence Strategy

### localStorage
- Key: `flux_app_state`
- Format: JSON stringified AppState
- Auto-save on every state change
- Auto-load on mount

### File System (Server)
- Path: `/data/emails.json`
- Format: Array of `{email, timestamp}`
- Gitignored (data privacy)

## Momentum Calculation Logic

### Formula
```typescript
// Task completion rate
completionRate = completedTasks / totalTasks

// Momentum change
if (completionRate === 1.0) {
  momentum += 20  // All tasks done
} else if (completionRate >= 0.5) {
  momentum += 10  // At least half done
} else if (!isRestDay) {
  momentum -= 15  // Decay on missed day
}

// Bounds
momentum = clamp(momentum, 0, 100)
```

### Sanctuary State Mapping
```typescript
if (isRestDay) {
  return 'rest'
} else if (momentum >= 60) {
  return 'active'
} else {
  return 'sleepy'
}
```

## Animation Strategy

### Library: Framer Motion

**Why Framer Motion?**
- Declarative API (easy to read)
- Physics-based animations
- Layout animations
- Gesture support
- TypeScript support

**Usage Patterns:**

1. **Enter/Exit Animations**
```typescript
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -20 }}
>
```

2. **State Transitions**
```typescript
<motion.div
  animate={{ scale: isActive ? 1 : 0.9 }}
  transition={{ duration: 0.3 }}
>
```

3. **Gestures**
```typescript
<motion.button
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
>
```

## Styling Architecture

### Tailwind CSS v4

**Configuration Method:** CSS-based (no JS config)
- `@import "tailwindcss"`
- `@theme { ... }` for custom values
- Inline in `app/globals.css`

**Custom Design Tokens:**
```css
@theme {
  /* Colors */
  --color-active-yellow: #FCD34D;
  --color-sleepy-blue: #93C5FD;
  --color-rest-navy: #1E3A8A;

  /* Shadows */
  --shadow-soft: ...;
  --shadow-glow: ...;

  /* Radius */
  --radius-2xl: 1.5rem;
}
```

**Usage in Components:**
```typescript
<div className="bg-active-yellow rounded-2xl shadow-soft">
```

## Performance Optimizations

### Bundle Splitting
- Next.js automatic code splitting
- Dynamic imports for modals
- Tree-shaking unused code

### Animation Performance
- CSS transforms (GPU-accelerated)
- `will-change` hints
- 60fps target maintained

### Asset Optimization
- SVG for all illustrations (scalable)
- No raster images (smaller bundle)
- Inline critical CSS

### Caching Strategy
- Static generation where possible
- API routes cached on edge
- localStorage reduces server calls

## Security Considerations

### API Routes
- Rate limiting (3 req/min per IP)
- Email validation (regex + sanitization)
- OpenAI key server-side only
- No sensitive data in responses

### Client-Side
- No secrets in client code
- localStorage data non-sensitive
- HTTPS enforced (Vercel default)

### Data Privacy
- Emails stored, not shared
- No tracking without consent
- Can add GDPR compliance easily

## Scalability Path

### Current (MVP)
- localStorage (client)
- JSON file (server)
- Manual email export

### Future (V2)
- Firebase/Supabase (real-time sync)
- User accounts (authentication)
- Cloud storage (multi-device)
- Analytics dashboard
- A/B testing framework

## Error Handling

### Client-Side
- React Error Boundaries (future)
- Graceful fallbacks for API failures
- User-friendly error messages

### Server-Side
- Try-catch blocks on API routes
- Fallback responses for AI
- File system error handling
- Rate limit responses

### localStorage
- Try-catch for read/write
- Fallback to defaults if corrupt
- Clear data option available

---

## Technology Choices Rationale

| Technology | Reason |
|------------|--------|
| **Next.js** | Server-side rendering, API routes, excellent DX |
| **TypeScript** | Type safety, better autocomplete, fewer bugs |
| **Tailwind v4** | Rapid styling, consistent design, small bundle |
| **Framer Motion** | Best-in-class animations, great DX |
| **React Context** | Simple state management for single-page app |
| **localStorage** | No backend needed for MVP, instant persistence |
| **OpenAI API** | Best-in-class AI, simple integration |
| **JSON Files** | Simplest possible storage for email collection |

---

This architecture balances **simplicity** (easy to understand and modify) with **scalability** (clear upgrade path to production features).
