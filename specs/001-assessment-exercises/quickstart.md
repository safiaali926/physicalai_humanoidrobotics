# Quickstart: Assessment Exercises Module

**Branch**: `001-assessment-exercises` | **Date**: 2025-12-05 | **Spec**: [specs/001-assessment-exercises/spec.md](specs/001-assessment-exercises/spec.md)
**Plan**: [specs/001-assessment-exercises/plan.md](specs/001-assessment-exercises/plan.md)

This Quickstart guide provides instructions for setting up, adding, and verifying the Assessment Exercises module within the Docusaurus documentation.

## 1. Local Development Setup

Ensure your Docusaurus development environment is set up. If not, follow the official Docusaurus installation guide.

1.  **Clone the repository**:
    ```bash
    git clone [repository_url]
    cd humanoidroboticsbookdoc
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Start the local development server**:
    ```bash
    npm run start
    ```
    This will open a new browser window with the Docusaurus site.

## 2. Adding a New Chapter Exercise File

To add a new exercise file for a textbook chapter:

1.  **Create a new MDX file**:
    Navigate to `docs/exercises/` and create a new MDX file following the naming convention `XX-chapter-name-exercises.mdx` (e.g., `05-new-chapter-exercises.mdx`).

2.  **Populate the MDX file with the required structure**:
    Each exercise file must adhere to the four-section template. Below is an example structure:

    ```mdx
    ---
    sidebar_position: 1
    title: [Chapter Name] Exercises
    ---

    # [Chapter Name] Exercises

    ## Multiple Choice Questions

    1.  What is the capital of France?
        A) Berlin
        B) Paris
        C) Rome
        D) Madrid
        <details>
          <summary>Answer</summary>
          B) Paris
        </details>

    ## Short Answer Questions

    1.  Explain the concept of ROS 2 nodes in your own words.
        <details>
          <summary>Suggested Answer</summary>
          ROS 2 nodes are executable processes that perform computation. They are designed to be modular, so a complex system can be built by combining many small, single-purpose nodes.
        </details>

    ## Fill-in-the-Blanks

    1.  ROS 2 uses a __________ middleware for communication between nodes.
        <details>
          <summary>Answer</summary>
          DDS (Data Distribution Service)
        </details>

    ## Hands-on Exercises

    ### Exercise: Create a Simple ROS 2 Publisher

    **Goal**: Create a ROS 2 Python publisher node that publishes "Hello ROS 2!" to the `/hello_topic` every 1 second.

    **Instructions**:

    1.  Create a new Python file named `my_publisher.py` in your ROS 2 workspace.
    2.  Add the necessary ROS 2 Python boilerplate.
    3.  Implement the publisher logic.

    ```bash
    # Example commands
    mkdir -p ~/ros2_ws/src/my_package/my_package
    cd ~/ros2_ws/src/my_package
    ros2 pkg create --build-type ament_python my_package --dependencies rclpy
    # ... more instructions and code ...
    ```

    **Required Deliverables**:
    -   Screenshot of `ros2 topic echo /hello_topic` showing your publisher's messages.
    -   The `my_publisher.py` file.
    ```

## 3. Updating the Docusaurus Sidebar Configuration

After creating a new exercise file, you need to add it to the Docusaurus sidebar:

1.  **Edit `sidebars.ts`**:
    Open `sidebars.ts` at the project root (`humanoidroboticsbookdoc/sidebars.ts`).

2.  **Add the "Exercise" category and link your new file**:
    Ensure there is a main category for `Exercise`. If not, add one. Then, add a link to your new exercise file.

    ```typescript
    // sidebars.ts example
    {
      type: 'category',
      label: 'Exercises',
      link: {
        type: 'generated-index',
        title: 'Assessment Exercises',
        description: 'Test your knowledge with these assessment exercises for each chapter.',
        slug: '/exercises',
      },
      items: [
        'exercises/01-ros2-exercises', // Link to your new exercise file (path relative to docs/)
        'exercises/02-digital-twin-exercises',
        // Add more exercise files here
      ],
    },
    ```

    Ensure the order matches your chapter progression.

## 4. Verifying the New Exercises

1.  **Check the Sidebar**: In your local Docusaurus development server, verify that the "Exercises" category appears in the sidebar and that your new exercise file is listed correctly.
2.  **Navigate to the Exercise Page**: Click on the link for your new exercise file and ensure its content renders as expected, with all sections and formatting intact.
3.  **Content Audit**:
    -   Confirm all four sections (MCQ, SA, FB, Hands-on) are present.
    -   Review questions and answers for clarity, conciseness, and accuracy suitable for the target audience.
    -   Verify code blocks for Hands-on Exercises are correctly formatted and commands are accurate.
    -   If applicable, perform a manual check to ensure the overall module meets the minimum question counts as specified in FR-008 of the `spec.md`.
