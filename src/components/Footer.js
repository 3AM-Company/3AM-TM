import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const FooterSection = styled.footer`
  background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%);
  border-top: 1px solid rgba(111, 26, 63, 0.3);
  padding: 3rem 2rem 2rem;
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 3rem;
  margin-bottom: 2rem;
`;

const FooterColumn = styled.div`
  color: #ccc;
`;

const FooterTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 1.5rem;
  background: linear-gradient(45deg, #6F1A3F, #C82B3F);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const FooterText = styled.p`
  line-height: 1.6;
  margin-bottom: 1rem;
`;

const FooterLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`;

const FooterLink = styled.a`
  color: #ccc;
  text-decoration: none;
  transition: color 0.3s ease;
  position: relative;

  &:hover {
    color: #C82B3F;
  }

  &::before {
    content: '▶';
    position: absolute;
    left: -1rem;
    opacity: 0;
    transition: all 0.3s ease;
    color: #C82B3F;
  }

  &:hover::before {
    opacity: 1;
    left: -0.5rem;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
`;

const SocialLink = styled(motion.a)`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: rgba(111, 26, 63, 0.2);
  border: 1px solid rgba(111, 26, 63, 0.3);
  border-radius: 50%;
  color: #C82B3F;
  text-decoration: none;
  font-size: 1.2rem;
  transition: all 0.3s ease;

  &:hover {
    background: linear-gradient(45deg, #6F1A3F, #C82B3F);
    color: #fff;
    transform: translateY(-2px);
  }
`;

const FooterBottom = styled.div`
  border-top: 1px solid rgba(111, 26, 63, 0.2);
  padding-top: 2rem;
  text-align: center;
  color: #666;
`;

const Copyright = styled.p`
  margin-bottom: 0.5rem;
`;

const CompanyQuote = styled.p`
  font-style: italic;
  color: #888;
  font-size: 0.9rem;
`;

const Footer = () => {
  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ];

  const services = [
    { name: 'XR & AR Solutions', href: '#services' },
    { name: 'AI & Machine Learning', href: '#services' },
    { name: 'Web Development', href: '#services' },
    { name: 'Cybersecurity', href: '#services' },
    { name: 'Digital Marketing', href: '#services' }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <FooterSection>
      <FooterContent>
        <FooterColumn>
          <FooterTitle>3AM Digital Labs</FooterTitle>
          <FooterText>
            Pioneering Tomorrow's Solutions, Today. A comprehensive digital transformation 
            powerhouse combining cutting-edge technology innovation with strategic marketing excellence.
          </FooterText>
          <SocialLinks>
            <SocialLink
              href="mailto:mqudah@3amdigitallabs.com"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              📧
            </SocialLink>
            <SocialLink
              href="tel:+9620795430116"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              📞
            </SocialLink>
            <SocialLink
              href="https://3amdigitallabs.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              🌐
            </SocialLink>
          </SocialLinks>
        </FooterColumn>

        <FooterColumn>
          <FooterTitle>Quick Links</FooterTitle>
          <FooterLinks>
            {quickLinks.map((link, index) => (
              <FooterLink
                key={index}
                onClick={() => scrollToSection(link.href.substring(1))}
              >
                {link.name}
              </FooterLink>
            ))}
          </FooterLinks>
        </FooterColumn>

        <FooterColumn>
          <FooterTitle>Our Services</FooterTitle>
          <FooterLinks>
            {services.map((service, index) => (
              <FooterLink
                key={index}
                onClick={() => scrollToSection('services')}
              >
                {service.name}
              </FooterLink>
            ))}
          </FooterLinks>
        </FooterColumn>

        <FooterColumn>
          <FooterTitle>Contact Info</FooterTitle>
          <FooterText>
            <strong>Phone:</strong> +962 (079) 543-0116<br />
            <strong>Email:</strong> mqudah@3amdigitallabs.com<br />
            <strong>Website:</strong> 3amdigitallabs.com
          </FooterText>
          <FooterText>
            <strong>Address:</strong><br />
            23B, Ground Floor,<br />
            King Hussein Business Park,<br />
            Amman, 11185, Jordan
          </FooterText>
        </FooterColumn>
      </FooterContent>

      <FooterBottom>
        <Copyright>
          Copyright © 2024 3AM Digital Labs. All Rights Reserved.
        </Copyright>
        <CompanyQuote>
          "Tell me and I forget, teach me and I may remember, involve me and I learn." — Benjamin Franklin
        </CompanyQuote>
      </FooterBottom>
    </FooterSection>
  );
};

export default Footer;

