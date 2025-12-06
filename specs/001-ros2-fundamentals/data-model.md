# Conceptual Data Model: ROS 2 Fundamentals and Robotic Nervous System

**Feature Branch**: `001-ros2-fundamentals`  
**Created**: 2025-12-05  
**Spec**: ../spec.md  
**Plan**: ../plan.md  
**Research**: ../research.md

## Key Conceptual Entities

This section outlines the primary conceptual entities that the "ROS 2 Fundamentals and Robotic Nervous System" chapter will cover, defining their roles, communication patterns, and purpose within the ROS 2 framework.

### 1. ROS 2 Node

-   **Definition**: A fundamental unit of execution in ROS 2. Nodes are individual processes that perform computation (e.g., controlling a motor, processing sensor data, running an algorithm).
-   **Role**: Each node typically focuses on a single, well-defined task. The entire robotic system is composed of many interconnected nodes working together.
-   **Key Attribute**: Nodes are isolated from each other, communicating via ROS 2 primitives.

### 2. ROS 2 Topic

-   **Definition**: A named bus over which nodes exchange messages. It is the most common communication method in ROS 2.
-   **Communication Pattern**: Asynchronous, publisher/subscriber (pub/sub) model.
    -   **Publisher**: A node that sends messages to a topic.
    -   **Subscriber**: A node that receives messages from a topic.
-   **Purpose**: Primarily used for continuous data streams where the order of messages matters, but not necessarily that every single message is received by every subscriber (e.g., sensor data, odometry, video feeds).

### 3. ROS 2 Service

-   **Definition**: A request/response communication pattern that allows nodes to offer a specific function that other nodes can call.
-   **Communication Pattern**: Synchronous, client/server model.
    -   **Service Server**: A node that provides a service.
    -   **Service Client**: A node that calls a service and waits for a response.
-   **Purpose**: Used for operations that require a direct response and where the client needs to wait for the computation to complete (e.g., trigger a specific robot action, query a state).

### 4. ROS 2 Action

-   **Definition**: A long-running, goal-oriented communication mechanism that provides periodic feedback and allows for preemption (cancellation).
-   **Communication Pattern**: Asynchronous, goal/feedback/result model (similar to pub/sub but with a clear start and end).
    -   **Action Server**: A node that provides an action, executing a long-running task.
    -   **Action Client**: A node that sends a goal to an action server, monitors its progress, and receives a final result.
-   **Purpose**: Ideal for tasks that take a long time to execute and for which feedback on progress is important (e.g., navigating to a distant goal, performing a complex manipulation task).

### 5. rclpy

-   **Definition**: The official Python client library for ROS 2. It provides the API and tools necessary for writing ROS 2 nodes in Python.
-   **Role**: Bridges Python programming to the ROS 2 communication middleware, allowing Python developers to create nodes that publish to topics, subscribe to topics, offer services, call services, and interact with actions.
-   **Usage**: Enables the implementation of Publisher/Subscriber pairs, Service Clients/Servers, and Action Clients/Servers directly in Python.

### 6. URDF (Unified Robot Description Format)

-   **Definition**: An XML format for describing a robot's physical components (links) and their connections (joints).
-   **Purpose**: To define the kinematic and dynamic properties of a single robot. It is primarily used for visualization, simulation, and basic motion planning.
-   **Key Elements**:
    -   **`<link>`**: Represents a rigid body part of the robot (e.g., a wheel, a torso segment). It defines its visual properties (mesh, color), inertial properties (mass, inertia matrix), and collision properties (geometry for physics simulation).
    -   **`<joint>`**: Describes the connection between two links, defining its type (e.g., fixed, revolute, prismatic), axis of rotation/translation, and limits.
-   **Relationship to Kinematics**: URDF files directly encode the kinematic structure of the robot, describing how its parts are connected and can move relative to each other.

### 7. XACRO

-   **Definition**: An XML macro language that extends URDF. It allows for more concise and readable robot descriptions, especially for complex robots with repetitive structures (e.g., multi-fingered grippers, wheeled robots with many similar modules).
-   **Purpose**: To simplify the creation and maintenance of URDF files by allowing the use of macros, constants, and mathematical expressions. URDF files are typically generated from XACRO files before being used by ROS 2.

### 8. ROS 2 Communication Graph

-   **Definition**: The dynamic network of all active ROS 2 processes (nodes) and their interconnections (via topics, services, actions).
-   **Components**: Composed of Nodes, Topics, Services, and Actions, all communicating efficiently.
-   **Conceptual Diagram**: A visual representation of how nodes are interconnected and data flows through the system. This helps in understanding the system's architecture and debugging.

### 9. Python 3

-   **Definition**: A widely used high-level, general-purpose programming language.
-   **Role**: The primary programming language for implementing `rclpy` nodes and scripts within this chapter, aligning with its popularity in robotics and AI.
