# Gazebo Physics: SDF vs. URDF

## Modeling the Environment and the Robot

This section explores how Gazebo's physics engine simulates gravity, collisions, and rigid body dynamics. It differentiates between URDF (Unified Robot Description Format) and SDF (Simulation Description Format), outlining their uses for modeling robots and environments, and briefly covers integrating these models into Gazebo.

### Core Physics Concepts in Gazebo

Gazebo's physics engine accurately simulates fundamental physical interactions:

-   **Gravity**: A constant force applied to all bodies, crucial for realistic robot behavior, stability, and locomotion. Correct configuration impacts how robots fall, balance, and move.
-   **Collision Detection and Response**: Identifies when objects interact or interpenetrate. The engine then calculates forces to prevent overlap and simulate realistic contact. Accurate collision models are vital for preventing interpenetration and enabling realistic robot-environment interaction. Careful design of simplified collision geometries balances accuracy with computational efficiency.
-   **Rigid Body Dynamics**: Governs the motion of interconnected rigid bodies under forces. Simulating this involves trade-offs between computational cost, numerical stability, and accurate contact/joint modeling. Despite complexity, it's essential for realistic robot simulation.

### URDF vs. SDF: Choosing the Right Description Format

When modeling robots and environments for Gazebo, URDF and SDF are key XML-based formats:

#### Unified Robot Description Format (URDF)

-   **Purpose**: Primarily describes the kinematic and dynamic properties of a **single robot**. Well-suited for defining a robot's physical structure (links, joints) and visual properties, especially for ROS.
-   **Strengths**: Simplicity for single-robot descriptions, native ROS tool integration.
-   **Limitations**: Cannot describe environments or multiple robots in one file, limited advanced simulation features, restricted kinematic chains.

#### Simulation Description Format (SDF)

-   **Purpose**: Comprehensive format to describe **entire simulation worlds**, including robots, static environments, sensors, lights, and physics parameters. Native to Gazebo.
-   **Strengths**: Describes full worlds, supports Gazebo's advanced features, nested models, kinematic loops, and detailed control over geometries.
-   **Limitations**: Can be more verbose than URDF for simple robots.

#### When to Use Which

-   **URDF**: For single robot kinematic/dynamic descriptions in ROS-centric applications.
-   **SDF**: For complete simulation worlds in Gazebo, including complex environments and advanced features.
    *   It's common to convert URDF to SDF or embed URDF within an SDF world file for use in Gazebo, as SDF offers a superset of URDF's simulation capabilities.

### Integrating Robot Models into Gazebo

Integrating models involves:

1.  **Model Definition**: Creating or obtaining URDF/SDF files, often augmented with Gazebo plugins for extended functionality (e.g., motor controllers, sensor drivers).
2.  **Placement in a World**: Using an SDF `.world` file to define the environment and include robot models. ROS launch files are typically used to start Gazebo, spawn the robot, and launch interacting ROS nodes.
3.  **ROS 2 Integration**: Utilizing `gazebo_ros_pkgs` (e.g., `gazebo_ros_control`) to bridge Gazebo and ROS 2. This ensures simulation data is published to ROS 2 topics and ROS 2 commands influence the simulation, creating a functional digital twin.
