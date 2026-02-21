# Flux MVP - Development Guide

## Quick Start

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local and add your OpenAI API key

# Run development server
npm run dev

# Open http://localhost:3000
```

## Project Phases Completed

### Phase 1: Project Setup & Foundation ✅
- Next.js 14+ with TypeScript and App Router
- Tailwind CSS v4 with custom cozy game color palette
- Framer Motion for animations
- Complete folder structure
- Environment configuration

### Phase 2: Core UI Components (Zones A-D) ✅
**Zone A - Sanctuary (Visual Centerpiece)**
- Three dynamic states: Active (sun), Sleepy (dim sun), Rest (moon)
- SVG-based illustrations with animated rays, twinkling stars
- Smooth state transitions
- Greeting messages that adapt to state

**Zone B - Momentum Ring**
- Circular progress indicator
- Animated progress changes
- Percentage display with status messages
- Rest day freeze indicator

**Zone C - Task List**
- Three default tasks: Drink Water, Read 10 mins, Stretch
- Custom checkbox styling with animations
- Strike-through and fade on completion
- Completion sparkle effects
- Hidden during rest days

**Zone D - Controls**
- "Take a Rest Day" button with gradient styling
- "Simulate Next Day" developer button
- Day counter
- Reset simulation feature
- Instructions panel

### Phase 3: Core Logic & State Management ✅
- React Context API for global state
- Momentum calculation with 7-day rolling average logic
- Task completion handlers
- Rest day freeze mechanics
- Simulation logic (uncheck tasks, apply decay)
- localStorage persistence

### Phase 4: Polish & Animations ✅
- Framer Motion integration
- Sanctuary ambient animations (pulse, twinkle)
- Momentum ring smooth fill animations
- Checkbox check animations
- Button hover and tap states
- Modal entrance/exit animations
- Responsive mobile-first design

### Phase 5: Call-to-Action & Email Capture ✅
- Modal component with overlay
- Email validation
- Form submission with loading states
- Success confirmation
- Trigger logic (2 minutes OR 8 interactions)
- localStorage tracking to prevent re-showing
- Honeypot spam prevention

### Phase 6: AI Integration - Gentle Nudge ✅
- OpenAI API integration (GPT-4o-mini)
- Server-side API route for security
- Prompt template for supportive messages
- Binary choice UI (do one thing OR rest)
- Trigger detection (48 hours inactivity)
- Manual trigger for testing
- Fallback messages when API unavailable

### Phase 7: Data Persistence ✅
- localStorage strategy for all state
- JSON file storage for email collection
- Task completion history tracking
- Simulation day counter
- First-time user initialization
- Reset functionality

## Architecture

### State Management
The app uses React Context (`AppContext`) for global state management:

```typescript
interface AppState {
  tasks: Task[];
  momentum: number; // 0-100
  sanctuaryState: 'active' | 'sleepy' | 'rest';
  isRestDay: boolean;
  currentDay: number;
  lastVisit: string | null;
  emailSubmitted: boolean;
  interactionCount: number;
  sessionStartTime: number;
}
```

### Momentum Rules
- **All tasks completed**: +20% momentum
- **Half tasks completed**: +10% momentum
- **No tasks completed**: -15% momentum (decay)
- **Rest day**: 0% change (frozen)
- **Sanctuary states**:
  - Active: momentum ≥ 60%
  - Sleepy: momentum < 60%
  - Rest: rest day active

### Data Flow
1. User interacts with UI (check task, toggle rest day)
2. Action triggers context update
3. Context recalculates momentum and sanctuary state
4. UI components re-render with new state
5. State persists to localStorage

## API Routes

### POST /api/waitlist
Collects email addresses for the waitlist.

**Request:**
```json
{
  "email": "user@example.com"
}
```

**Response:**
```json
{
  "message": "Successfully joined waitlist"
}
```

**Features:**
- Email validation
- Rate limiting (3 requests per minute per IP)
- Duplicate detection
- JSON file storage

### GET /api/gentle-nudge
Generates AI-powered re-engagement messages.

**Response:**
```json
{
  "message": "You've been away for a bit...",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

**Features:**
- OpenAI GPT-4o-mini integration
- Fallback messages if API unavailable
- Supportive, non-judgmental tone
- Binary choice suggestion

## Testing the MVP

### User Flow Testing
1. **First Visit**
   - Check initial momentum (50%)
   - Verify sanctuary is in active state
   - Confirm 3 tasks are present and unchecked

2. **Task Completion**
   - Check off all tasks
   - Watch momentum increase to 70%
   - See sanctuary stay active/brighten
   - Note interaction count increase

3. **Rest Day**
   - Click "Take a Rest Day"
   - Verify tasks hidden
   - Check sanctuary changes to moon
   - Confirm momentum frozen
   - See supportive message

4. **Simulation**
   - Click "Simulate Next Day"
   - Tasks reset to unchecked
   - Momentum decreases by ~15%
   - Day counter increments

5. **Email Modal**
   - Wait 2 minutes OR perform 8 interactions
   - Modal appears automatically
   - Submit email
   - Verify thank you message
   - Check data/emails.json

6. **Gentle Nudge**
   - Manually trigger (or wait 48 hours)
   - View AI-generated message
   - Test both action buttons

### Development Testing
```bash
# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Customization

### Changing Colors
Edit `/app/globals.css` `@theme` section:

```css
@theme {
  /* Active state */
  --color-active-yellow: #YOUR_COLOR;
  --color-active-orange: #YOUR_COLOR;

  /* Sleepy state */
  --color-sleepy-blue: #YOUR_COLOR;

  /* Rest mode */
  --color-rest-navy: #YOUR_COLOR;
}
```

### Adjusting Momentum Rules
Edit `/lib/momentum/calculations.ts`:

```typescript
// Change increase amount
const increase = 20; // Default: +20%

// Change decay rate
const decay = 15; // Default: -15%

// Change sanctuary threshold
if (momentum >= 60) // Default: 60%
```

### Modifying Trigger Conditions
Edit `/app/page.tsx`:

```typescript
// Email modal triggers
const timeThreshold = sessionDuration >= 120; // 2 minutes
const interactionThreshold = state.interactionCount >= 8;

// Gentle nudge trigger
// Edit in /lib/storage.ts
const hoursSinceLastVisit = 48; // 48 hours
```

## Performance Optimizations

- **Code Splitting**: Next.js automatically splits code
- **Image Optimization**: Use SVGs for scalability
- **Animation Performance**: CSS transforms for 60fps
- **Bundle Size**: ~300KB gzipped (excellent for SPA)

## Deployment Checklist

- [ ] Add real OpenAI API key to Vercel environment
- [ ] Set up custom domain (optional)
- [ ] Configure email service for notifications
- [ ] Add analytics (GA4, Plausible, etc.)
- [ ] Test on mobile devices
- [ ] Run Lighthouse audit
- [ ] Set up error monitoring (Sentry)

## Troubleshooting

### Build Errors
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### TypeScript Errors
```bash
# Regenerate types
npm run dev
# Stop server (Ctrl+C)
```

### localStorage Not Working
- Check browser privacy settings
- Verify not in incognito mode
- Clear browser data if needed

## Next Steps (Post-MVP)

See `/ai/roadmaps/mvp-build-roadmap.md` for:
- Phase 8: Content & Copy refinement
- Phase 9: Testing & Refinement
- Phase 10: Analytics & Tracking
- Phase 11: Deployment
- Phase 12: Post-Launch Iteration

## Support

For questions or issues, refer to:
- `/aiDocs/prd.md` - Product requirements
- `/aiDocs/mvp.md` - MVP scope and wireframes
- `/aiDocs/context.md` - Project overview
