import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const AboutSection = styled.section`
  padding: 6rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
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

const AboutContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const TextContent = styled.div`
  color: #ccc;
  line-height: 1.8;
`;

const Description = styled(motion.p)`
  font-size: 1.2rem;
  margin-bottom: 2rem;
  color: #fff;
  font-weight: 300;
`;

const MissionVision = styled.div`
  margin-bottom: 2rem;
`;

const MissionTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: #C82B3F;
  margin-bottom: 1rem;
`;

const MissionText = styled.p`
  font-size: 1.1rem;
  margin-bottom: 1.5rem;
  color: #ccc;
`;

const ValuesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ValueItem = styled(motion.div)`
  background: rgba(111, 26, 63, 0.1);
  border: 1px solid rgba(111, 26, 63, 0.3);
  padding: 1.5rem;
  border-radius: 10px;
  text-align: center;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(111, 26, 63, 0.2);
    border-color: rgba(200, 43, 63, 0.5);
    transform: translateY(-5px);
  }
`;

const ValueTitle = styled.h4`
  font-size: 1.1rem;
  font-weight: 600;
  color: #fff;
  margin-bottom: 0.5rem;
`;

const ValueDescription = styled.p`
  font-size: 0.9rem;
  color: #ccc;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
  margin-top: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const StatItem = styled(motion.div)`
  text-align: center;
  padding: 2rem;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 15px;
  border: 1px solid rgba(111, 26, 63, 0.2);
`;

const StatNumber = styled.div`
  font-size: 3rem;
  font-weight: 900;
  background: linear-gradient(45deg, #6F1A3F, #C82B3F);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  font-size: 1.1rem;
  color: #ccc;
  font-weight: 500;
`;

const About = () => {
  const values = [
    { title: "Innovation & Excellence", description: "Cutting-edge solutions" },
    { title: "Client-Centric", description: "Collaborative approach" },
    { title: "Impact-Focused", description: "Measurable results" },
    { title: "Seamless Integration", description: "Smooth implementation" }
  ];

  const stats = [
    { number: "100+", label: "Government Services Secured" },
    { number: "15+", label: "Websites Created" },
    { number: "5+", label: "Mobile Apps Developed" },
    { number: "20+", label: "Web Applications Deployed" }
  ];

  return (
    <AboutSection id="about">
      <SectionTitle
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        About 3AM Digital Labs
      </SectionTitle>

      <AboutContent>
        <TextContent>
          <Description
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            A comprehensive digital transformation powerhouse combining cutting-edge technology innovation with strategic marketing excellence to empower businesses in the digital age.
          </Description>

          <MissionVision
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <MissionTitle>Our Mission</MissionTitle>
            <MissionText>
              To empower organizations by delivering innovative digital solutions and strategic marketing excellence that drive growth, resilience, and market success in the rapidly evolving digital landscape.
            </MissionText>
          </MissionVision>
        </TextContent>

        <ValuesGrid
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {values.map((value, index) => (
            <ValueItem
              key={index}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ValueTitle>{value.title}</ValueTitle>
              <ValueDescription>{value.description}</ValueDescription>
            </ValueItem>
          ))}
        </ValuesGrid>
      </AboutContent>

      <StatsGrid>
        {stats.map((stat, index) => (
          <StatItem
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
          >
            <StatNumber>{stat.number}</StatNumber>
            <StatLabel>{stat.label}</StatLabel>
          </StatItem>
        ))}
      </StatsGrid>
    </AboutSection>
  );
};

export default About;

