import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const ServicesSection = styled.section`
  padding: 6rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
  background: linear-gradient(135deg, rgba(111, 26, 63, 0.05) 0%, rgba(200, 43, 63, 0.05) 100%);
  border-radius: 20px;
  margin-bottom: 4rem;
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

const ServiceTabs = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 3rem;
  flex-wrap: wrap;
  gap: 1rem;
`;

const TabButton = styled(motion.button)`
  background: ${props => props.active ? 'linear-gradient(45deg, #6F1A3F, #C82B3F)' : 'transparent'};
  border: 2px solid ${props => props.active ? 'transparent' : 'rgba(111, 26, 63, 0.5)'};
  color: ${props => props.active ? '#fff' : '#ccc'};
  padding: 1rem 2rem;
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

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
`;

const ServiceCard = styled(motion.div)`
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(111, 26, 63, 0.3);
  border-radius: 15px;
  padding: 2rem;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &:hover {
    border-color: rgba(200, 43, 63, 0.6);
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(111, 26, 63, 0.2);
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(45deg, #6F1A3F, #C82B3F);
  }
`;

const ServiceIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 1.5rem;
  background: linear-gradient(45deg, #6F1A3F, #C82B3F);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const ServiceTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 1rem;
`;

const ServiceDescription = styled.p`
  color: #ccc;
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

const ServiceFeatures = styled.ul`
  list-style: none;
  padding: 0;
`;

const FeatureItem = styled.li`
  color: #ccc;
  margin-bottom: 0.5rem;
  position: relative;
  padding-left: 1.5rem;

  &::before {
    content: '▶';
    position: absolute;
    left: 0;
    color: #C82B3F;
    font-size: 0.8rem;
  }
`;

const Services = () => {
  const [activeTab, setActiveTab] = useState('technology');

  const serviceCategories = {
    technology: {
      title: 'Core Technology Solutions',
      services: [
        {
          icon: '🥽',
          title: 'XR & Immersive Experiences',
          description: 'Cutting-edge augmented and virtual reality solutions',
          features: [
            'Augmented Reality (AR) applications',
            'Virtual Reality (VR) experiences',
            'Mixed Reality (MR) solutions',
            'Gamified AR quest systems'
          ]
        },
        {
          icon: '🤖',
          title: 'Artificial Intelligence & ML',
          description: 'AI-powered automation and intelligent solutions',
          features: [
            'AI-powered automation solutions',
            'Predictive analytics and insights',
            'Machine learning implementations',
            'Business process optimization'
          ]
        },
        {
          icon: '💻',
          title: 'Software Development',
          description: 'Custom applications and enterprise solutions',
          features: [
            'Custom web applications',
            'Mobile app development',
            'Enterprise software solutions',
            'Full-stack development'
          ]
        },
        {
          icon: '🔒',
          title: 'Cybersecurity & QA',
          description: 'Advanced security and quality assurance',
          features: [
            'Penetration testing',
            'Vulnerability assessments',
            'Security audits',
            'Data migration with integrity'
          ]
        }
      ]
    },
    marketing: {
      title: 'Digital Marketing & Brand Solutions',
      services: [
        {
          icon: '📈',
          title: 'Digital Marketing Strategy',
          description: 'Comprehensive digital marketing campaigns',
          features: [
            'Social media strategy',
            'Content marketing & SEO',
            'Performance-driven campaigns',
            'Marketing optimization'
          ]
        },
        {
          icon: '🎨',
          title: 'Brand Development',
          description: 'Complete brand identity and positioning',
          features: [
            'Brand strategy & positioning',
            'Visual identity design',
            'Brand guidelines',
            'Market differentiation'
          ]
        },
        {
          icon: '👥',
          title: 'Influencer & Partner Marketing',
          description: 'Strategic partnerships and influencer campaigns',
          features: [
            'Influencer marketing campaigns',
            'Partner relationship management',
            'Community engagement',
            'Social media strategies'
          ]
        },
        {
          icon: '📢',
          title: 'Public Relations',
          description: 'PR strategy and reputation management',
          features: [
            'PR strategy & execution',
            'Media relations',
            'Crisis communication',
            'Reputation management'
          ]
        }
      ]
    }
  };

  const currentServices = serviceCategories[activeTab];

  return (
    <ServicesSection id="services">
      <SectionTitle
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        Our Services
      </SectionTitle>

      <ServiceTabs>
        <TabButton
          active={activeTab === 'technology'}
          onClick={() => setActiveTab('technology')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Technology Solutions
        </TabButton>
        <TabButton
          active={activeTab === 'marketing'}
          onClick={() => setActiveTab('marketing')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Marketing & Brand
        </TabButton>
      </ServiceTabs>

      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <ServicesGrid>
          {currentServices.services.map((service, index) => (
            <ServiceCard
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <ServiceIcon>{service.icon}</ServiceIcon>
              <ServiceTitle>{service.title}</ServiceTitle>
              <ServiceDescription>{service.description}</ServiceDescription>
              <ServiceFeatures>
                {service.features.map((feature, featureIndex) => (
                  <FeatureItem key={featureIndex}>{feature}</FeatureItem>
                ))}
              </ServiceFeatures>
            </ServiceCard>
          ))}
        </ServicesGrid>
      </motion.div>
    </ServicesSection>
  );
};

export default Services;

