# Tasks: Assessment Exercises Module

**Branch**: `001-assessment-exercises` | **Date**: 2025-12-05 | **Spec**: [specs/001-assessment-exercises/spec.md](specs/001-assessment-exercises/spec.md)
**Plan**: [specs/001-assessment-exercises/plan.md](specs/001-assessment-exercises/plan.md)

## Phase 1: Setup

These tasks focus on establishing the basic structure and navigation for the assessment exercises.

- [X] T001 Create the `exercises` directory for exercise content in `docs/exercises/`
- [X] T002 Create `_category_.json` for the `exercises` directory in `docs/exercises/_category_.json`
- [X] T003 Modify `sidebars.ts` to add the "Exercise" top-level category in `sidebars.ts`

## Phase 2: User Story 2 - Navigate Exercise Content (Priority: P2)

**Goal**: As a student, I want to easily find and access the assessment exercises for any chapter so I can quickly start my review.
**Independent Test**: Verify that the Docusaurus sidebar contains the "Exercise" category and its sub-entries (exercise files) are correctly linked and navigable.

- [X] T004 [P] [US2] Create an MDX file for "ROS 2 Fundamentals" exercises in `docs/exercises/01-ros2-fundamentals-exercises.mdx`
- [X] T005 [P] [US2] Create an MDX file for "Physics Simulation (Digital Twin)" exercises in `docs/exercises/02-physics-simulation-exercises.mdx`
- [X] T006 [P] [US2] Create an MDX file for "Advanced Perception (Isaac)" exercises in `docs/exercises/03-advanced-perception-isaac-exercises.mdx`
- [X] T007 [P] [US2] Create an MDX file for "Conversational Robotics (VLA)" exercises in `docs/exercises/04-conversational-robotic-vla-exercises.mdx`
- [X] T008 [US2] Update `sidebars.ts` to link to `01-ros2-fundamentals-exercises.mdx` in `sidebars.ts`
- [X] T009 [US2] Update `sidebars.ts` to link to `02-physics-simulation-exercises.mdx` in `sidebars.ts`
- [X] T010 [US2] Update `sidebars.ts` to link to `03-advanced-perception-isaac-exercises.mdx` in `sidebars.ts`
- [X] T011 [US2] Update `sidebars.ts` to link to `04-conversational-robotics-vla-exercises.mdx` in `sidebars.ts`

## Phase 3: User Story 1 - Self-Assess Chapter Knowledge (Priority: P1)

**Goal**: As a student, I want to complete assessment exercises for a specific chapter so I can check my understanding and review key concepts.
**Independent Test**: Verify that each exercise file is correctly structured with four sections and contains questions and answers as specified in the `spec.md` and `data-model.md`.

- [X] T012 [P] [US1] Populate `01-ros2-fundamentals-exercises.mdx` with content: MCQs, SAs, FBs, Hands-on exercises, including answers in `docs/exercises/01-ros2-fundamentals-exercises.mdx`
- [X] T013 [P] [US1] Populate `02-physics-simulation-exercises.mdx` with content: MCQs, SAs, FBs, Hands-on exercises, including answers in `docs/exercises/02-physics-simulation-exercises.mdx`
- [X] T014 [P] [US1] Populate `03-advanced-perception-isaac-exercises.mdx` with content: MCQs, SAs, FBs, Hands-on exercises, including answers in `docs/exercises/03-advanced-perception-isaac-exercises.mdx`
- [X] T015 [P] [US1] Populate `04-conversational-robotics-vla-exercises.mdx` with content: MCQs, SAs, FBs, Hands-on exercises, including answers in `docs/exercises/04-conversational-robotics-vla-exercises.mdx`

## Phase 4: Polish & Cross-Cutting Concerns

- [X] T016 Content audit: Verify all exercise files conform to the four-section structure in `docs/exercises/`
- [X] T017 Content audit: Verify that across all exercises, the minimum question counts (20 MCQs, 12 SAs, 12 FBs, 8 Hands-on) are met
- [X] T018 Verify all hands-on terminal commands are correctly formatted in code blocks across `docs/exercises/`

## Dependencies

- Phase 1 tasks must be completed before Phase 2.
- Phase 2 tasks (creating empty exercise files and linking them) must be completed before Phase 3 (populating content).
- Phase 4 tasks can begin once Phase 3 is substantially complete.

## Parallel Execution Examples

-   **Parallel within Phase 1**: T001, T002 can be executed in parallel.
-   **Parallel within Phase 2**: T004, T005, T006, T007 can be executed in parallel.
-   **Parallel within Phase 3**: T012, T013, T014, T015 can be executed in parallel.

## Implementation Strategy

The implementation will follow an MVP-first approach, prioritizing the setup of navigation, then incrementally adding content for each chapter's exercises. This allows for early testing of the Docusaurus integration and content structure before all content is finalized. The independent test criteria for each user story ensure that value is delivered at each major increment.
