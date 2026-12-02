import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import Header from '../Header/Header';
import { ProjectsData } from './ProjectsData';
import './Projects.css';

export default function Projects() {
  const navigate = useNavigate();
  const featuredProjects = ProjectsData.slice(0, 6);

  const handleOpenProject = (project) => {
    navigate(`/projects?project=${project.id}`, {
      state: { selectedProjectId: project.id },
    });
  };

  const handleSeeAll = () => {
    navigate('/projects');
  };

  const handleCardKeyDown = (e, project) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpenProject(project);
    }
  };

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <Header maintext="Projekty" smalltext="Wybrane realizacje" />

        <div className="projects-grid">
          {featuredProjects.map((project) => {
            const visibleTechs = project.technologies.slice(0, 4);
            const remainingCount = project.technologies.length - visibleTechs.length;

            return (
              <article
                key={project.id}
                className="project-card"
                onClick={() => handleOpenProject(project)}
                onKeyDown={(e) => handleCardKeyDown(e, project)}
                role="button"
                tabIndex={0}
              >
                <div className="project-image-wrapper">
                  <img
                    src={project.img}
                    alt={project.title}
                    className="project-image"
                    loading="lazy"
                  />
                </div>

                <div className="project-body">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>

                  <div className="project-tech-list">
                    {visibleTechs.map((tech) => (
                      <span key={`${project.id}-${tech}`} className="project-tech-tag">
                        {tech}
                      </span>
                    ))}
                    {remainingCount > 0 && (
                      <span className="project-tech-tag project-tech-more">
                        +{remainingCount}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="projects-more-wrapper">
          <button type="button" className="projects-all-btn" onClick={handleSeeAll}>
            <span>Zobacz wszystkie projekty</span>
            <FaArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}