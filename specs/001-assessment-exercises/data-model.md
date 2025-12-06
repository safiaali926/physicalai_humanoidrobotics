# Data Model: Assessment Exercises Module

**Branch**: `001-assessment-exercises` | **Date**: 2025-12-05 | **Spec**: [specs/001-assessment-exercises/spec.md](specs/001-assessment-exercises/spec.md)
**Plan**: [specs/001-assessment-exercises/plan.md](specs/001-assessment-exercises/plan.md)

The data model for this feature primarily describes the structure and content of the exercise files themselves within the Docusaurus documentation.

-   **Exercise Module**: Represents the entire collection of exercise files.
    -   Attributes: `TotalMCQs`, `TotalSAs`, `TotalFBs`, `TotalHandsOn` (meta-data for content audit, tracked during content creation).
-   **Chapter Exercise File**: An individual MDX file (e.g., `01-ros2-exercises.mdx`) located under `docs/exercises/`.
    -   Attributes: `ChapterTitle` (e.g., "ROS 2 Fundamentals"), `FileName` (e.g., "01-ros2-exercises.mdx"), `FilePath` (e.g., `docs/exercises/01-ros2-exercises.mdx`), `SidebarEntryTitle` (e.g., "ROS 2 Exercises").
    -   Sections: Must contain exactly four H2-level sections: "Multiple Choice Questions", "Short Answer Questions", "Fill-in-the-Blanks", "Hands-on Exercises".
-   **Question**: A generic structure for a question within an exercise file.
    -   Attributes: `QuestionText` (string), `Answer/SolutionText` (string), `Type` (enum: MCQ, SA, FB, Hands-on).
-   **Multiple Choice Question**:
    -   Attributes: `Options` (list of strings, usually A, B, C, D), `CorrectOptionIndex` (integer, 0-based index of correct option).
-   **Fill-in-the-Blanks Question**:
    -   Attributes: `BlankedSentence` (string with placeholders, e.g., "The capital of France is \[_]"), `CorrectWords` (list of strings corresponding to the blanks).
-   **Hands-on Exercise**:
    -   Attributes: `Instructions` (detailed steps as markdown), `RequiredDeliverables` (what the student needs to show/produce), `TerminalCommands` (code blocks within markdown instructions).

**Relationships:**

-   One `Exercise Module` contains many `Chapter Exercise File`s.
-   One `Chapter Exercise File` contains many `Question`s.
-   Each `Question` type has specific attributes.
-   Each `Chapter Exercise File` corresponds to one `Textbook Chapter` (implicitly, by name and content focus).
