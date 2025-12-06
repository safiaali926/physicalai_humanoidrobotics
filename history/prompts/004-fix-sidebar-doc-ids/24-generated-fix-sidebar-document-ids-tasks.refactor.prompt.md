---
id: 24
title: Generated Fix Sidebar Document IDs Tasks
stage: refactor
date: 2025-12-05
surface: agent
model: gemini-1.5-flash
feature: 004-fix-sidebar-doc-ids
branch: 004-fix-sidebar-doc-ids
user: 
command: /sp.tasks Task: Correct Docusaurus Sidebar Document IDs ### Goal Fix the Document ID mismatch error by updating the 'Exercises' category items in `sidebars.ts` to use the correct IDs that Docusaurus generated (without the numeric prefixes). ### Steps 1. **Modify `sidebars.ts`:** Locate the `items` array within the 'Exercises' category definition. 2. **Update IDs:** Replace the prefixed IDs with the available, correct IDs: * Change `'exercises/01-ros2-fundamentals-exercises'` to `'exercises/ros2-fundamentals-exercises'` * Change `'exercises/02-physics-simulation-exercises'` to `'exercises/physics-simulation-exercises'` * Change `'exercises/03-advanced-perception-isaac-exercises'` to `'exercises/advanced-perception-isaac-exercises'` * Change `'exercises/04-conversational-robotics-vla-exercises'` to `'exercises/conversational-robotics-vla-exercises'` 3. **Instruction Output:** Provide the final instruction to the user for restarting the server. ### Deliverables - The corrected content of the `sidebars.ts` file.
labels:
  - tasks
  - refactor
links:
  spec: N/A
  plan: N/A
  ticket: null
  adr: null
  pr: null
files_yaml:
  - specs/004-fix-sidebar-doc-ids/tasks.md
tests_yaml: []
prompt_text: |-
  /sp.tasks Task: Correct Docusaurus Sidebar Document IDs ### Goal Fix the Document ID mismatch error by updating the 'Exercises' category items in `sidebars.ts` to use the correct IDs that Docusaurus generated (without the numeric prefixes). ### Steps 1. **Modify `sidebars.ts`:** Locate the `items` array within the 'Exercises' category definition. 2. **Update IDs:** Replace the prefixed IDs with the available, correct IDs: * Change `'exercises/01-ros2-fundamentals-exercises'` to `'exercises/ros2-fundamentals-exercises'` * Change `'exercises/02-physics-simulation-exercises'` to `'exercises/physics-simulation-exercises'` * Change `'exercises/03-advanced-perception-isaac-exercises'` to `'exercises/advanced-perception-isaac-exercises'` * Change `'exercises/04-conversational-robotics-vla-exercises'` to `'exercises/conversational-robotics-vla-exercises'` 3. **Instruction Output:** Provide the final instruction to the user for restarting the server. ### Deliverables - The corrected content of the `sidebars.ts` file.
response_text: |-
  The `tasks.md` file for the sidebar document ID fix has been generated at `specs/004-fix-sidebar-doc-ids/tasks.md`.

  **Summary of Tasks:**
  - **Total task count**: 6
  - **Task count per user story**: N/A (this is a fix)
  - **Parallel opportunities identified**: N/A
  - **Independent test criteria for each story**: N/A
  - **Suggested MVP scope**: N/A
  - **Format validation**: All tasks adhere to the checklist format.
outcome: Tasks generated and validated.
evaluation: The tasks successfully break down the fix into actionable, sequential steps, adhering to the specified format.
---
