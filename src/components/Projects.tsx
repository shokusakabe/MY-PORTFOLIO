import { useState } from 'react';
import './Projects.css';

type Project = {
  id: number;
  title: string;
  description: string;
  image: string;
  tag: string;
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      title: 'Interactive Quiz App',
      description: 'A dynamic quiz application with real-time scoring and responsive design.',
      image: './images/projects/02_interactive_quiz_app.png',
      tag: 'WEB APP'
    },
    {
      id: 2,
      title: 'Expense Tracker',
      description: 'Personal finance management tool to track daily expenses and visualize spending habits.',
      image: './images/projects/04_expense_tracker.png',
      tag: 'FINANCE'
    },
    {
      id: 3,
      title: 'Task Management Board',
      description: 'A Kanban-style productivity tool for managing projects and team tasks.',
      image: './images/projects/06_task_management_board.png',
      tag: 'PRODUCTIVITY'
    }
  ];


  return (
    <section className="projects section-padding" id="projects">
      <div className="section-content">
        <div className="section-header">
          <h2 className="section-title">FEATURED PROJECTS</h2>
          <a href="#" className="view-all">VIEW ALL PROJECTS <span className="arrow">→</span></a>
        </div>
        
        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.id}>
              <div className="project-image-wrapper">
                <span className="project-tag">{project.tag}</span>
                <img src={project.image} alt={project.title} className="project-image" />
              </div>
              <div className="project-info">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <button className="project-link" onClick={() => setSelectedProject(project)}>
                  VIEW PROJECT <span className="arrow">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div className="project-modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="project-modal-content" onClick={e => e.stopPropagation()}>
            <button className="project-modal-close" onClick={() => setSelectedProject(null)} aria-label="Close modal">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
            <div className="project-modal-image-wrapper">
              <img src={selectedProject.image} alt={selectedProject.title} className="project-modal-image" />
            </div>
            <div className="project-modal-info">
              <span className="project-modal-tag">{selectedProject.tag}</span>
              <h2 className="project-modal-title">{selectedProject.title}</h2>
              <p className="project-modal-desc">{selectedProject.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
