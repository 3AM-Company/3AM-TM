import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const ProjectsSection = styled.section`
  padding: 6rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const SectionTitle = styled(motion.h2)`
  font-size: 3rem;
  font-weight: 800;
  text-align: center;
  margin-bottom: 3rem;
  background: linear-gradient(45deg, #6F1A3F, #C82B3F);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const ProjectFilters = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 3rem;
  flex-wrap: wrap;
  gap: 1rem;
`;

const FilterButton = styled(motion.button)`
  background: ${props => props.active ? 'linear-gradient(45deg, #6F1A3F, #C82B3F)' : 'transparent'};
  border: 2px solid ${props => props.active ? 'transparent' : 'rgba(111, 26, 63, 0.5)'};
  color: ${props => props.active ? '#fff' : '#ccc'};
  padding: 0.8rem 1.5rem;
  border-radius: 50px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: linear-gradient(45deg, #6F1A3F, #C82B3F);
    color: #fff;
    border-color: transparent;
  }
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
`;

const ProjectCard = styled(motion.div)`
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(111, 26, 63, 0.3);
  border-radius: 15px;
  overflow: hidden;
  transition: all 0.3s ease;
  position: relative;

  &:hover {
    border-color: rgba(200, 43, 63, 0.6);
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(111, 26, 63, 0.2);
  }
`;

const ProjectImage = styled.div`
  height: 200px;
  background: linear-gradient(135deg, rgba(111, 26, 63, 0.3), rgba(200, 43, 63, 0.3));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
    transform: translateX(-100%);
    transition: transform 0.6s ease;
  }

  ${ProjectCard}:hover &::before {
    transform: translateX(100%);
  }
`;

const ProjectContent = styled.div`
  padding: 2rem;
`;

const ProjectTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 1rem;
`;

const ProjectDescription = styled.p`
  color: #ccc;
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

const ProjectTech = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
`;

const TechTag = styled.span`
  background: rgba(111, 26, 63, 0.2);
  color: #C82B3F;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
  border: 1px solid rgba(111, 26, 63, 0.3);
`;

const ProjectLink = styled.a`
  color: #C82B3F;
  text-decoration: none;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: color 0.3s ease;

  &:hover {
    color: #fff;
  }
`;

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'Quest and Treats (AR Gamification)',
      description: 'Gamified Augmented Reality quest system for customer engagement and foot traffic solutions with in-store quest solving and reward system.',
      tech: ['AR', 'Gamification', 'Reward Engine'],
      icon: '🎮',
      category: 'ar',
      link: '#'
    },
    {
      id: 2,
      title: 'Qudah Labs (QCL) Platform',
      description: 'Specialized laboratory services platform with enhanced user access and streamlined solutions for laboratory management.',
      tech: ['Web Development', 'Platform', 'User Management'],
      icon: '🧪',
      category: 'web',
      link: 'https://labs.qudah.com'
    },
    {
      id: 3,
      title: 'RSS Jordan Cybersecurity Initiative',
      description: 'National security project involving penetration testing for 100+ governmental services with comprehensive vulnerability assessments.',
      tech: ['Cybersecurity', 'Penetration Testing', 'Government'],
      icon: '🛡️',
      category: 'security',
      link: '#'
    },
    {
      id: 4,
      title: 'Aqari jo Project',
      description: 'Real estate digital solutions with market positioning and digital presence optimization for the real estate sector.',
      tech: ['Real Estate', 'Digital Marketing', 'Web Development'],
      icon: '🏠',
      category: 'marketing',
      link: '#'
    },
    {
      id: 5,
      title: 'Alzoubi Jewelry Project',
      description: 'Luxury brand digital transformation with e-commerce and marketing strategy for high-end jewelry retail.',
      tech: ['E-commerce', 'Luxury Brand', 'Digital Marketing'],
      icon: '💎',
      category: 'marketing',
      link: '#'
    },
    {
      id: 6,
      title: 'Dr Ahmad Al-khaldi & Al Itqan Center',
      description: 'Healthcare digital solutions with patient engagement and service optimization for medical practices.',
      tech: ['Healthcare', 'Patient Management', 'Digital Solutions'],
      icon: '🏥',
      category: 'web',
      link: '#'
    }
  ];

  const filters = [
    { key: 'all', label: 'All Projects' },
    { key: 'ar', label: 'AR/VR' },
    { key: 'web', label: 'Web Development' },
    { key: 'security', label: 'Cybersecurity' },
    { key: 'marketing', label: 'Marketing' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <ProjectsSection id="projects">
      <SectionTitle
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        Flagship Projects
      </SectionTitle>

      <ProjectFilters>
        {filters.map((filter) => (
          <FilterButton
            key={filter.key}
            active={activeFilter === filter.key}
            onClick={() => setActiveFilter(filter.key)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {filter.label}
          </FilterButton>
        ))}
      </ProjectFilters>

      <ProjectsGrid>
        {filteredProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
          >
            <ProjectImage>
              {project.icon}
            </ProjectImage>
            <ProjectContent>
              <ProjectTitle>{project.title}</ProjectTitle>
              <ProjectDescription>{project.description}</ProjectDescription>
              <ProjectTech>
                {project.tech.map((tech, techIndex) => (
                  <TechTag key={techIndex}>{tech}</TechTag>
                ))}
              </ProjectTech>
              <ProjectLink href={project.link} target="_blank" rel="noopener noreferrer">
                View Project →
              </ProjectLink>
            </ProjectContent>
          </ProjectCard>
        ))}
      </ProjectsGrid>
    </ProjectsSection>
  );
};

export default Projects;

