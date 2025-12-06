# Research Findings: ROS 2 Fundamentals and Robotic Nervous System

**Feature Branch**: `001-ros2-fundamentals`  
**Created**: 2025-12-05  
**Spec**: ../spec.md  
**Plan**: ../plan.md

## Research Approach

The research for this chapter will adopt a **research-concurrent** approach, meaning information gathering will be interleaved with the writing process. This ensures that the content remains up-to-date and accurate as it is developed.

Primary sources for research will include:
-   **Official ROS 2 Humble/Iron Documentation**: This will be the authoritative source for all ROS 2 concepts, syntax, and command-line tool usage, ensuring technical accuracy and consistency with the specified ROS 2 distributions.
-   **Hackathon I Course Document**: This document will provide specific hardware context and any unique constraints or guidelines relevant to the course material, ensuring the chapter's content aligns with the curriculum.

## Key Decisions and Rationale

### Robot Description Format: URDF vs. XACRO

-   **Decision**: The chapter will **prioritize URDF** (Unified Robot Description Format) for defining robot structures.
-   **Rationale**: URDF is a simpler, foundational XML format for describing a robot's kinematic and dynamic properties. It offers a lower learning curve for beginners, making it ideal for introducing robot modeling concepts.
-   **Alternatives Considered**: XACRO.
-   **Option/Tradeoff**: XACRO will be briefly mentioned as a macro-based extension to URDF. While powerful for complex, repetitive robot models, its introduction will be kept concise to maintain focus on foundational URDF concepts, but acknowledging its existence for more advanced use cases.

### Node Execution Style: Single-process vs. Multi-process Executors

-   **Decision**: The chapter will **focus on Multi-process Executors** as the standard node execution style.
-   **Rationale**: Multi-process execution, where each ROS 2 node runs as a separate operating system process, provides a simpler conceptual model for beginners when starting a ROS application. It's the default and most common way to run individual nodes.
-   **Alternatives Considered**: Single-process Executors.
-   **Option/Tradeoff**: Single-process Executors will be briefly introduced as an advanced optimization technique for scenarios requiring reduced inter-process communication overhead and improved performance. This acknowledges its utility without making it a primary focus for beginners.

### Citation Style

-   **Decision**: The chapter will consistently use **APA Citation Style** throughout.
-   **Rationale**: Adherence to APA style is specified as a requirement in the project's Constitution, ensuring academic rigor and consistency across all content.
-   **Alternatives Considered**: Other citation styles (e.g., MLA, Chicago).
-   **Tradeoff**: None, as the style is mandated by the Constitution.
