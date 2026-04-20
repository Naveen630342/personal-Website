import React from 'react';
import ProjectCard from './ProjectCard';

const Projects = () => {
  const projectList = [
    {
      title: "AI-Powered Interview Preparation",
      description: "A full-stack MERN application designed to help users prepare for interviews using AI-generated questions.",
      features: [
        "Secure authentication using JWT and password hashing",
        "Dynamically generated personalized interview questions",
        "Responsive UI with protected routes",
        "Focused on scalability and user experience"
      ],
      tags: ["MERN", "AI API", "JWT"],
      github: "https://github.com/Naveen630342/PrepAi"
    },
    {
      title: "AI Chatbot for Campus Assistance",
      description: "An NLP-based chatbot built to assist users with campus-related queries.",
      features: [
        "Developed using Python, Rasa, and MySQL",
        "Structured database for efficient retrieval",
        "Conversational flows for improved user interaction",
        "Admin dashboard for monitoring and analytics"
      ],
      tags: ["Python", "Rasa", "MySQL", "NLP"],
      github: "https://github.com/Naveen630342/AI-Chat-Bot-For-Campus-Assistance"
    },
    {
      title: "EventSphere – Event Management",
      description: "A scalable MERN-based application for managing and participating in events.",
      features: [
        "Secure authentication and access control",
        "Event creation, registration, and participation workflows",
        "Test payment system for transaction simulation",
        "Clean and responsive user interface"
      ],
      tags: ["MERN", "Payments", "Responsive"],
      github: "https://github.com/Naveen630342/EventSphere"
    }
  ];

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-white flex items-center">
          <span className="w-12 h-[2px] bg-blue-500 mr-4"></span>
          Projects
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projectList.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
