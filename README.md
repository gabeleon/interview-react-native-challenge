# React Native — Interview Challenge

## How This Works

The app has five tasks, each with a React Native component that needs work. **You only need to edit files in `components/`** — everything else is already wired up. Use the Previous/Next buttons to navigate between tasks.

Each component file has a comment at the top explaining what to do, and TODO comments at the specific spots where code needs to change.

## Key Files

| File | What it does |
|---|---|
| `components/GoalCard.tsx` | Task 1 — savings goal card with bugs to fix |
| `components/GoalList.tsx` | Task 2 — goal list with filters to wire up |
| `components/AddContribution.tsx` | Task 3 — contribution form to complete |
| `components/MilestoneList.tsx` | Task 4 — empty component to build (stretch) |
| `components/GoalDetail.tsx` | Task 5 — working component with issues to find |
| `data/goal-helpers.ts` | Data helpers and types (read-only reference) |

---

## Task 1: Fix the Bugs (~5 min)

**File:** `components/GoalCard.tsx`

This card component has 3 visible bugs. Look at the cards on screen, then find and fix each bug in the code.

- **1a:** The progress bar width is wrong
- **1b:** Two of the labels are displaying each other's data
- **1c:** The "Completed ✓" badge shows on every card, even when it shouldn't

## Task 2: Wire the Filters (~10 min)

**File:** `components/GoalList.tsx`

The tabs and cards render, but nothing is connected. Wire them up:

- **2a:** Make the filter tabs work — tap a tab, filter the goals
- **2b:** Wire up the search input to filter by goal name
- **2c:** Combine both filters so they work together
- **2d:** Show "No goals found" when nothing matches

## Task 3: Build the Form (~10 min)

**File:** `components/AddContribution.tsx`

This form has UI but the logic is incomplete. Fix the issues in order:

- **3a:** The form submits with invalid amounts — add validation and show the error
- **3b:** Wire up the status state so the user gets feedback when they submit
- **3c:** Disable the button while loading
- **3d:** Handle success and error states properly

## Task 4: Build From Scratch (~5 min, stretch)

**File:** `components/MilestoneList.tsx`

Build a milestone tracker. The props, types, and styles are defined — implement the rendering:

- **4a:** Render milestones with reached/unreached/next styling
- **4b:** Handle the case where there are no milestones

## Task 5: Review & Improve (~20 min, Principal-level)

**File:** `components/GoalDetail.tsx`

This detail screen works in the happy path, but has issues across three areas: **performance**, **accessibility**, and **error handling**.

Review the code, identify problems, and fix as many as you can. There are no TODO comments — finding the issues is part of the task.
