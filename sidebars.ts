import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    'physicalai',
    'capstone',

      {
      type: 'category',
      label: 'Basic',
      link: {
        type: 'generated-index',
        title: 'Module 1: The Robotic Nervous System (ROS 2)',
        description: 'Learn more advanced topics!',
      },
      items: [
        {
          type: 'category',
          label: 'Module 1: The Robotic Nervous System (ROS 2)',
          link: {
            type: 'generated-index',
            title: 'Module 1: The Robotic Nervous System (ROS 2)',
          },
          items: [
            'tutorial-basics/ros-fundamentals/index',
          
          ],
        },
        {
          type: 'category',
          label: 'Module 2: The Digital Twin (Gazebo & Unity)',
          link: {
            type: 'generated-index',
            title: 'Module 2: The Digital Twin (Gazebo & Unity)',
          },
          items: [
            'tutorial-basics/physics-simulation/index',
          'tutorial-basics/physics-simulation/introduction-to-digital-twins',
          'tutorial-basics/physics-simulation/gazebo-physics-sdf-urdf',
          'tutorial-basics/physics-simulation/simulating-perception',
          'tutorial-basics/physics-simulation/unity-visualization',
          ],
        },
      ],
    },

    {
      type: 'category',
      label: 'Advance',
      link: {
        type: 'generated-index',
        title: 'Advance',
        description: 'Learn more advanced topics!',
      },
      items: [
        {
          type: 'category',
          label: 'Module 3: The AI-Robot Brain (NVIDIA Isaac™)',
          link: {
            type: 'generated-index',
            title: 'Module 3: The AI-Robot Brain (NVIDIA Isaac™)',
          },
          items: [
            'tutorial-extras/advanced-perception-isaac/index',
            'tutorial-extras/advanced-perception-isaac/isaac-ecosystem-sim-ros',
            'tutorial-extras/advanced-perception-isaac/visual-slam-perception-pipeline',
            'tutorial-extras/advanced-perception-isaac/bipedal-path-planning-nav2',
            'tutorial-extras/advanced-perception-isaac/hardware-demands-rtx-jetson',
          ],
        },
        {
          type: 'category',
          label: 'Module 4: Vision-Language-Action (VLA)',
          link: {
            type: 'generated-index',
            title: 'Module 4: Vision-Language-Action (VLA)',
          },
          items: [
            'tutorial-extras/conversational-robotics-vla/index',
            'tutorial-extras/conversational-robotics-vla/voice-interface-whisper',
            'tutorial-extras/conversational-robotics-vla/cognitive-planning-llms',
            'tutorial-extras/conversational-robotics-vla/language-to-action-bridge',
            'tutorial-extras/conversational-robotics-vla/multi-modal-context-hri',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Assessments',
      link: {
        type: 'generated-index',
        title: 'Assessment Exercises',
        description: 'Test your knowledge with these assessment exercises for each chapter.',
        slug: '/exercises',
      },
      items: [
        'exercises/ros2-fundamentals-exercises',
        'exercises/physics-simulation-exercises',
        'exercises/advanced-perception-isaac-exercises',
        'exercises/conversational-robotics-vla-exercises',
      ],
    },
  ],
};

export default sidebars;