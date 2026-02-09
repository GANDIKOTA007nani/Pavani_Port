import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { ConfigProvider } from 'antd';
import {
  MailOutlined,
  PhoneOutlined,
  LinkedinOutlined,
  GithubOutlined,
  ArrowRightOutlined,
  CodeOutlined,
  DatabaseOutlined,
  CloudOutlined,
  ToolOutlined,
  SafetyOutlined,
  RocketOutlined,
  TrophyOutlined
} from '@ant-design/icons';
import { motion } from 'framer-motion';

// Styled Components
const AppContainer = styled.div`
  font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: #0A0E27;
  color: #E4E4E7;
  min-height: 100vh;
  overflow-x: hidden;
`;

const BgAnimation = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  background: 
    radial-gradient(circle at 20% 50%, rgba(108, 99, 255, 0.3) 0%, transparent 50%),
    radial-gradient(circle at 80% 80%, rgba(139, 127, 255, 0.2) 0%, transparent 50%),
    radial-gradient(circle at 40% 20%, rgba(108, 99, 255, 0.15) 0%, transparent 50%);
  animation: bgShift 20s ease-in-out infinite;

  @keyframes bgShift {
    0%, 100% { transform: scale(1) rotate(0deg); }
    50% { transform: scale(1.1) rotate(2deg); }
  }
`;

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;

  @media (max-width: 768px) {
    padding: 0 1rem;
  }
`;

const Nav = styled.nav`
  padding: 2rem 0;
  position: sticky;
  top: 0;
  background: rgba(10, 14, 39, 0.8);
  backdrop-filter: blur(10px);
  z-index: 100;
  border-bottom: 1px solid rgba(108, 99, 255, 0.1);
`;

const NavContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.div`
  font-family: 'Playfair Display', serif;
  font-size: 1.5rem;
  font-weight: 900;
  background: linear-gradient(135deg, #6C63FF 0%, #8B7FFF 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const NavLinks = styled.ul`
  display: flex;
  gap: 2.5rem;
  list-style: none;
  margin: 0;
  padding: 0;

  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled.a`
  color: #A1A1AA;
  text-decoration: none;
  font-weight: 500;
  position: relative;
  transition: color 0.3s;

  &::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 0;
    height: 2px;
    background: #6C63FF;
    transition: width 0.3s;
  }

  &:hover {
    color: #8B7FFF;
    &::after {
      width: 100%;
    }
  }
`;

const Hero = styled.section`
  min-height: 90vh;
  display: flex;
  align-items: center;
  padding: 4rem 0;
`;

const HeroContent = styled.div`
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 4rem;
  align-items: center;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`;

const HeroText = styled(motion.div)``;

const HeroLabel = styled.span`
  display: inline-block;
  padding: 0.5rem 1rem;
  background: rgba(108, 99, 255, 0.1);
  border: 1px solid #6C63FF;
  border-radius: 50px;
  color: #8B7FFF;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 1.5rem;
  animation: pulse 2s ease-in-out infinite;

  @keyframes pulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(108, 99, 255, 0.3); }
    50% { box-shadow: 0 0 0 10px transparent; }
  }
`;

const Title = styled.h1`
  font-family: 'Playfair Display', serif;
  font-size: 4.5rem;
  font-weight: 900;
  line-height: 1.1;
  margin-bottom: 1.5rem;
  background: linear-gradient(135deg, #fff 0%, #E4E4E7 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  @media (max-width: 968px) {
    font-size: 3rem;
  }

  @media (max-width: 640px) {
    font-size: 2.5rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.25rem;
  color: #A1A1AA;
  margin-bottom: 2rem;
  max-width: 600px;
`;

const CTAButtons = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 3rem;

  @media (max-width: 640px) {
    flex-direction: column;
  }
`;

const Button = styled.a`
  padding: 1rem 2rem;
  border-radius: 50px;
  font-weight: 600;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s;
  border: none;
  cursor: pointer;
  font-size: 1rem;

  ${props => props.$primary && `
    background: linear-gradient(135deg, #6C63FF 0%, #8B7FFF 100%);
    color: white;
    box-shadow: 0 10px 30px rgba(108, 99, 255, 0.3);

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 15px 40px rgba(108, 99, 255, 0.3);
      color: white;
    }
  `}

  ${props => props.$secondary && `
    background: transparent;
    color: #E4E4E7;
    border: 2px solid rgba(108, 99, 255, 0.3);

    &:hover {
      border-color: #6C63FF;
      background: rgba(108, 99, 255, 0.1);
      color: #E4E4E7;
    }
  `}
`;

const HeroStats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const StatItem = styled(motion.div)`
  text-align: center;
  padding: 1.5rem;
  background: rgba(26, 31, 58, 0.6);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  border: 1px solid rgba(108, 99, 255, 0.1);
  transition: all 0.3s;

  &:hover {
    border-color: #6C63FF;
    transform: translateY(-5px);
  }
`;

const StatNumber = styled.div`
  font-size: 2.5rem;
  font-weight: 700;
  background: linear-gradient(135deg, #6C63FF 0%, #8B7FFF 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  color: #A1A1AA;
  font-size: 0.875rem;
`;

const CodeWindow = styled(motion.div)`
  background: #1A1F3A;
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid rgba(108, 99, 255, 0.2);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
`;

const CodeHeader = styled.div`
  background: rgba(10, 14, 39, 0.5);
  padding: 1rem 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  border-bottom: 1px solid rgba(108, 99, 255, 0.1);
`;

const CodeDot = styled.div`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #A1A1AA;

  &:nth-child(1) { background: #FF5F56; }
  &:nth-child(2) { background: #FFBD2E; }
  &:nth-child(3) { background: #27C93F; }
`;

const CodeContent = styled.div`
  padding: 2rem;
  font-family: 'Courier New', monospace;
  font-size: 0.875rem;
  line-height: 1.8;
`;

const CodeLine = styled(motion.div)`
  .keyword { color: #FF79C6; }
  .function { color: #50FA7B; }
  .string { color: #F1FA8C; }
`;

const Section = styled.section`
  padding: 6rem 0;
`;

const SectionHeader = styled(motion.div)`
  text-align: center;
  margin-bottom: 4rem;
`;

const SectionLabel = styled.div`
  font-size: 0.875rem;
  font-weight: 600;
  color: #6C63FF;
  text-transform: uppercase;
  letter-spacing: 2px;
  margin-bottom: 1rem;
`;

const SectionTitle = styled.h2`
  font-family: 'Playfair Display', serif;
  font-size: 3rem;
  font-weight: 900;
  color: #E4E4E7;
  margin-bottom: 1rem;

  @media (max-width: 968px) {
    font-size: 2rem;
  }
`;

const SectionSubtitle = styled.p`
  font-size: 1.125rem;
  color: #A1A1AA;
  max-width: 600px;
  margin: 0 auto;
`;

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
`;

const SkillCategory = styled(motion.div)`
  background: rgba(26, 31, 58, 0.6);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(108, 99, 255, 0.1);
  border-radius: 20px;
  padding: 2rem;
  transition: all 0.3s;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: linear-gradient(90deg, #6C63FF 0%, #8B7FFF 100%);
    transform: scaleX(0);
    transition: transform 0.3s;
  }

  &:hover::before {
    transform: scaleX(1);
  }

  &:hover {
    border-color: #6C63FF;
    transform: translateY(-5px);
  }
`;

const SkillIcon = styled.div`
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #6C63FF 0%, #8B7FFF 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
`;

const SkillTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #E4E4E7;
`;

const SkillTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const SkillTag = styled.span`
  padding: 0.5rem 1rem;
  background: rgba(108, 99, 255, 0.1);
  border: 1px solid rgba(108, 99, 255, 0.2);
  border-radius: 50px;
  font-size: 0.875rem;
  color: #A1A1AA;
  transition: all 0.3s;

  &:hover {
    background: rgba(108, 99, 255, 0.2);
    border-color: #6C63FF;
    color: #8B7FFF;
    transform: scale(1.05);
  }
`;

const ExperienceTimeline = styled.div`
  max-width: 900px;
  margin: 0 auto;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    left: 30px;
    top: 0;
    bottom: 0;
    width: 2px;
    background: linear-gradient(180deg, #6C63FF 0%, transparent 100%);
  }
`;

const ExperienceItem = styled(motion.div)`
  position: relative;
  padding-left: 80px;
  margin-bottom: 3rem;
`;

const ExperienceMarker = styled.div`
  position: absolute;
  left: 16px;
  top: 0;
  width: 30px;
  height: 30px;
  background: linear-gradient(135deg, #6C63FF 0%, #8B7FFF 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 0 8px rgba(108, 99, 255, 0.2);
`;

const ExperienceContent = styled.div`
  background: rgba(26, 31, 58, 0.6);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(108, 99, 255, 0.1);
  border-radius: 20px;
  padding: 2rem;
  transition: all 0.3s;

  &:hover {
    border-color: #6C63FF;
    transform: translateX(10px);
  }
`;

const ExperienceHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 1rem;
  flex-wrap: wrap;
  gap: 1rem;
`;

const ExperienceTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: #E4E4E7;
  margin-bottom: 0.25rem;
`;

const ExperienceCompany = styled.p`
  color: #8B7FFF;
  font-weight: 600;
  margin: 0;
`;

const ExperienceDate = styled.span`
  color: #A1A1AA;
  font-size: 0.875rem;
  padding: 0.5rem 1rem;
  background: rgba(108, 99, 255, 0.1);
  border-radius: 50px;
`;

const ExperienceList = styled.ul`
  list-style: none;
  margin-top: 1rem;
  padding: 0;
`;

const ExperienceListItem = styled.li`
  padding-left: 1.5rem;
  margin-bottom: 0.75rem;
  position: relative;
  color: #A1A1AA;

  &::before {
    content: '▹';
    position: absolute;
    left: 0;
    color: #6C63FF;
  }
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ProjectCard = styled(motion.div)`
  background: rgba(26, 31, 58, 0.6);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(108, 99, 255, 0.1);
  border-radius: 20px;
  overflow: hidden;
  transition: all 0.3s;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: linear-gradient(90deg, #6C63FF 0%, #8B7FFF 100%);
    transform: scaleX(0);
    transition: transform 0.3s;
  }

  &:hover::before {
    transform: scaleX(1);
  }

  &:hover {
    border-color: #6C63FF;
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  }
`;

const ProjectContent = styled.div`
  padding: 2rem;
`;

const ProjectHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 1rem;
  gap: 1rem;
`;

const ProjectTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: #E4E4E7;
  margin: 0;
`;

const ProjectDate = styled.span`
  color: #A1A1AA;
  font-size: 0.875rem;
  background: rgba(108, 99, 255, 0.1);
  padding: 0.25rem 0.75rem;
  border-radius: 50px;
  white-space: nowrap;
`;

const ProjectDescription = styled.p`
  color: #A1A1AA;
  margin-bottom: 1.5rem;
  line-height: 1.7;
`;

const ProjectTech = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const TechBadge = styled.span`
  padding: 0.4rem 0.8rem;
  background: rgba(108, 99, 255, 0.1);
  border: 1px solid rgba(108, 99, 255, 0.2);
  border-radius: 50px;
  font-size: 0.75rem;
  color: #8B7FFF;
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
`;

const ContactItem = styled(motion.a)`
  background: rgba(26, 31, 58, 0.6);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(108, 99, 255, 0.1);
  border-radius: 20px;
  padding: 2rem;
  transition: all 0.3s;
  text-decoration: none;
  color: inherit;
  display: block;
  text-align: center;

  &:hover {
    border-color: #6C63FF;
    transform: translateY(-5px);
    color: inherit;
  }
`;

const ContactIcon = styled.div`
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #6C63FF 0%, #8B7FFF 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  margin: 0 auto 1rem;
`;

const ContactLabel = styled.div`
  font-size: 0.875rem;
  color: #A1A1AA;
  margin-bottom: 0.5rem;
`;

const ContactValue = styled.div`
  color: #E4E4E7;
  font-weight: 600;
  word-break: break-all;
`;

const Footer = styled.footer`
  padding: 3rem 0;
  border-top: 1px solid rgba(108, 99, 255, 0.1);
  text-align: center;
  color: #A1A1AA;
`;

const FooterContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 2rem;

  @media (max-width: 640px) {
    justify-content: center;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
`;

const SocialLink = styled.a`
  width: 40px;
  height: 40px;
  background: rgba(108, 99, 255, 0.1);
  border: 1px solid rgba(108, 99, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #E4E4E7;
  text-decoration: none;
  transition: all 0.3s;
  font-size: 18px;

  &:hover {
    background: #6C63FF;
    border-color: #6C63FF;
    transform: translateY(-3px);
    color: white;
  }
`;

function App() {
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({
              ...prev,
              [entry.target.id]: true
            }));
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -100px 0px' }
    );

    document.querySelectorAll('[data-animate]').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerChildren = {
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const skills = [
    {
      icon: <CodeOutlined />,
      title: 'Frontend Development',
      tags: ['React.js', 'Next.js', 'React Native', 'JavaScript ES6+', 'HTML5', 'CSS3', 'Ant Design', 'Material UI', 'Bootstrap']
    },
    {
      icon: <DatabaseOutlined />,
      title: 'Backend Development',
      tags: ['Node.js', 'REST APIs', 'JWT Auth', 'Python', 'Java', 'SQL']
    },
    {
      icon: <DatabaseOutlined />,
      title: 'Databases',
      tags: ['MongoDB', 'PostgreSQL', 'MySQL']
    },
    {
      icon: <CloudOutlined />,
      title: 'DevOps & Cloud',
      tags: ['Git', 'GitHub', 'Docker', 'AWS EC2', 'AWS S3', 'Vercel', 'Netlify', 'CI/CD']
    },
    {
      icon: <SafetyOutlined />,
      title: 'ERP Systems',
      tags: ['Procurement', 'Inventory', 'Finance', 'Projects', 'Warehouse', 'Infor LN']
    },
    {
      icon: <ToolOutlined />,
      title: 'Testing & Tools',
      tags: ['Playwright', 'Postman', 'Swagger', 'Jira', 'Figma', 'Agile/Scrum']
    }
  ];

  const experiences = [
    {
      title: 'Full-Stack Developer',
      company: 'Piersoft Technologies Pvt Ltd',
      date: 'June 2023 - Present',
      icon: '💼',
      items: [
        'Developed and maintained full-stack web applications using React and Node.js',
        'Designed RESTful APIs and integrated third-party services',
        'Improved application performance by 30% through frontend optimization and database query enhancements',
        'Collaborated with designers, product managers, and QA teams in Agile sprints',
        'Deployed applications using AWS and Docker with CI/CD pipelines',
        'Built reusable UI components used across multiple projects'
      ]
    },
    {
      title: 'Junior Full-Stack Developer',
      company: 'Piersoft Technologies Pvt Ltd',
      date: 'June 2022 - May 2023',
      icon: '🌱',
      items: [
        'Assisted in developing responsive UI components using React and CSS frameworks',
        'Implemented backend features with Node.js and MongoDB',
        'Wrote unit tests and fixed bugs to improve application stability',
        'Participated in code reviews and sprint planning',
        'Supported Infor LN ERP upgrade from version 10.4 to 10.7'
      ]
    }
  ];

  const projects = [
    {
      title: 'DTS - Digital Tracking System',
      date: 'Dec 2025 - Present',
      description: 'Comprehensive financial transaction tracking system with real-time monitoring, role-based access control, and optimized performance for large datasets.',
      tech: ['React.js', 'Node.js', 'REST APIs', 'State Management']
    },
    {
      title: 'Projects ERP Module',
      date: 'Jun 2025 - Present',
      description: 'End-to-end ERP solution with reusable components and APIs handling complex business workflows and data operations.',
      tech: ['React.js', 'Node.js', 'PostgreSQL', 'ERP']
    },
    {
      title: 'Procure 360',
      date: 'Jul 2024 - Present',
      description: 'Complete procurement management system featuring requisitions, multi-level approvals, vendor interactions, and optimized API performance.',
      tech: ['React.js', 'REST APIs', 'Procurement', 'Workflow']
    },
    {
      title: 'Item & Vendor Portals',
      date: 'Jan 2024 - Jun 2024',
      description: 'Role-based portal system with secure authentication, CRUD operations, and real-time data synchronization for vendor and item management.',
      tech: ['React.js', 'Authentication', 'CRUD APIs', 'Real-time']
    },
    {
      title: 'ERP Master Data Portal',
      date: 'Jun 2023 - Jan 2024',
      description: 'Dynamic master data management interface with comprehensive validation, error handling, and audit logging capabilities.',
      tech: ['React.js', 'Node.js', 'Database APIs', 'Validation']
    },
    {
      title: 'Fund Flows Management',
      date: 'May 2023 - Jun 2023',
      description: 'Financial tracking system managing fund movements, approval workflows, with robust backend validation and API-level security.',
      tech: ['React.js', 'Node.js', 'Security', 'Finance']
    }
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#6C63FF',
          colorBgBase: '#0A0E27',
          colorTextBase: '#E4E4E7'
        }
      }}
    >
      <AppContainer>
        <BgAnimation />
        
        <Nav>
          <Container>
            <NavContent>
              <Logo>PK.</Logo>
              <NavLinks>
                <li><NavLink onClick={() => scrollToSection('about')}>About</NavLink></li>
                <li><NavLink onClick={() => scrollToSection('skills')}>Skills</NavLink></li>
                <li><NavLink onClick={() => scrollToSection('experience')}>Experience</NavLink></li>
                <li><NavLink onClick={() => scrollToSection('projects')}>Projects</NavLink></li>
                <li><NavLink onClick={() => scrollToSection('contact')}>Contact</NavLink></li>
              </NavLinks>
            </NavContent>
          </Container>
        </Nav>

        <Hero id="about">
          <Container>
            <HeroContent>
              <HeroText
                initial="hidden"
                animate="visible"
                variants={fadeInUp}
              >
                <HeroLabel>✨ Available for opportunities</HeroLabel>
                <Title>Pavani Karrothu</Title>
                <Subtitle>
                  Full-Stack Developer crafting scalable, user-centric applications with expertise in React, Node.js, and ERP systems. 
                  Bridging the gap between elegant frontend experiences and robust backend architecture.
                </Subtitle>
                <CTAButtons>
                  <Button $primary onClick={() => scrollToSection('contact')}>
                    Let's Connect <ArrowRightOutlined />
                  </Button>
                  <Button 
                    $secondary 
                    href="https://www.linkedin.com/in/pavani-karrothu-8059a6257" 
                    target="_blank"
                  >
                    View LinkedIn
                  </Button>
                </CTAButtons>
                <HeroStats>
                  <StatItem whileHover={{ scale: 1.05 }}>
                    <StatNumber>3+</StatNumber>
                    <StatLabel>Years Experience</StatLabel>
                  </StatItem>
                  <StatItem whileHover={{ scale: 1.05 }}>
                    <StatNumber>8+</StatNumber>
                    <StatLabel>Major Projects</StatLabel>
                  </StatItem>
                  <StatItem whileHover={{ scale: 1.05 }}>
                    <StatNumber>100%</StatNumber>
                    <StatLabel>Client Satisfaction</StatLabel>
                  </StatItem>
                </HeroStats>
              </HeroText>
              
              <CodeWindow
                initial="hidden"
                animate="visible"
                variants={{ ...fadeInUp, visible: { ...fadeInUp.visible, transition: { delay: 0.3, duration: 0.6 } } }}
              >
                <CodeHeader>
                  <CodeDot />
                  <CodeDot />
                  <CodeDot />
                </CodeHeader>
                <CodeContent>
                  {[
                    '<span class="keyword">const</span> <span class="function">developer</span> = {',
                    '  name: <span class="string">"Pavani Karrothu"</span>,',
                    '  role: <span class="string">"Full-Stack Developer"</span>,',
                    '  skills: [<span class="string">"React"</span>, <span class="string">"Node.js"</span>, <span class="string">"ERP"</span>],',
                    '  passion: <span class="string">"Building impactful solutions"</span>',
                    '};'
                  ].map((line, i) => (
                    <CodeLine
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.2, duration: 0.5 }}
                      dangerouslySetInnerHTML={{ __html: line }}
                    />
                  ))}
                </CodeContent>
              </CodeWindow>
            </HeroContent>
          </Container>
        </Hero>

        <Section id="skills">
          <Container>
            <SectionHeader
              id="skills-header"
              data-animate
              initial="hidden"
              animate={isVisible['skills-header'] ? 'visible' : 'hidden'}
              variants={fadeInUp}
            >
              <SectionLabel>Technical Arsenal</SectionLabel>
              <SectionTitle>Skills & Expertise</SectionTitle>
              <SectionSubtitle>
                A comprehensive toolkit for building modern, scalable applications from frontend to backend
              </SectionSubtitle>
            </SectionHeader>
            <SkillsGrid>
              {skills.map((skill, index) => (
                <SkillCategory
                  key={index}
                  id={`skill-${index}`}
                  data-animate
                  initial="hidden"
                  animate={isVisible[`skill-${index}`] ? 'visible' : 'hidden'}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.02 }}
                >
                  <SkillIcon>{skill.icon}</SkillIcon>
                  <SkillTitle>{skill.title}</SkillTitle>
                  <SkillTags>
                    {skill.tags.map((tag, i) => (
                      <SkillTag key={i}>{tag}</SkillTag>
                    ))}
                  </SkillTags>
                </SkillCategory>
              ))}
            </SkillsGrid>
          </Container>
        </Section>

        <Section id="experience">
          <Container>
            <SectionHeader
              id="exp-header"
              data-animate
              initial="hidden"
              animate={isVisible['exp-header'] ? 'visible' : 'hidden'}
              variants={fadeInUp}
            >
              <SectionLabel>Career Journey</SectionLabel>
              <SectionTitle>Professional Experience</SectionTitle>
              <SectionSubtitle>
                Building enterprise solutions and delivering value through innovative technology
              </SectionSubtitle>
            </SectionHeader>
            <ExperienceTimeline>
              {experiences.map((exp, index) => (
                <ExperienceItem
                  key={index}
                  id={`exp-${index}`}
                  data-animate
                  initial="hidden"
                  animate={isVisible[`exp-${index}`] ? 'visible' : 'hidden'}
                  variants={fadeInUp}
                >
                  <ExperienceMarker>{exp.icon}</ExperienceMarker>
                  <ExperienceContent>
                    <ExperienceHeader>
                      <div>
                        <ExperienceTitle>{exp.title}</ExperienceTitle>
                        <ExperienceCompany>{exp.company}</ExperienceCompany>
                      </div>
                      <ExperienceDate>{exp.date}</ExperienceDate>
                    </ExperienceHeader>
                    <ExperienceList>
                      {exp.items.map((item, i) => (
                        <ExperienceListItem key={i}>{item}</ExperienceListItem>
                      ))}
                    </ExperienceList>
                  </ExperienceContent>
                </ExperienceItem>
              ))}
            </ExperienceTimeline>
          </Container>
        </Section>

        <Section id="projects">
          <Container>
            <SectionHeader
              id="proj-header"
              data-animate
              initial="hidden"
              animate={isVisible['proj-header'] ? 'visible' : 'hidden'}
              variants={fadeInUp}
            >
              <SectionLabel>Portfolio</SectionLabel>
              <SectionTitle>Featured Projects</SectionTitle>
              <SectionSubtitle>
                Real-world applications solving complex business challenges
              </SectionSubtitle>
            </SectionHeader>
            <ProjectsGrid>
              {projects.map((project, index) => (
                <ProjectCard
                  key={index}
                  id={`proj-${index}`}
                  data-animate
                  initial="hidden"
                  animate={isVisible[`proj-${index}`] ? 'visible' : 'hidden'}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.02 }}
                >
                  <ProjectContent>
                    <ProjectHeader>
                      <ProjectTitle>{project.title}</ProjectTitle>
                      <ProjectDate>{project.date}</ProjectDate>
                    </ProjectHeader>
                    <ProjectDescription>{project.description}</ProjectDescription>
                    <ProjectTech>
                      {project.tech.map((tech, i) => (
                        <TechBadge key={i}>{tech}</TechBadge>
                      ))}
                    </ProjectTech>
                  </ProjectContent>
                </ProjectCard>
              ))}
            </ProjectsGrid>
          </Container>
        </Section>

        <Section id="contact">
          <Container>
            <SectionHeader
              id="contact-header"
              data-animate
              initial="hidden"
              animate={isVisible['contact-header'] ? 'visible' : 'hidden'}
              variants={fadeInUp}
            >
              <SectionLabel>Get In Touch</SectionLabel>
              <SectionTitle>Let's Build Something Amazing</SectionTitle>
              <SectionSubtitle>
                Open to exciting opportunities and collaborations. Feel free to reach out!
              </SectionSubtitle>
            </SectionHeader>
            <ContactGrid>
              <ContactItem
                href="mailto:Karrothupavani228@gmail.com"
                id="contact-0"
                data-animate
                initial="hidden"
                animate={isVisible['contact-0'] ? 'visible' : 'hidden'}
                variants={fadeInUp}
                whileHover={{ scale: 1.05 }}
              >
                <ContactIcon><MailOutlined /></ContactIcon>
                <ContactLabel>Email</ContactLabel>
                <ContactValue>Karrothupavani228@gmail.com</ContactValue>
              </ContactItem>
              <ContactItem
                href="tel:+918142359228"
                id="contact-1"
                data-animate
                initial="hidden"
                animate={isVisible['contact-1'] ? 'visible' : 'hidden'}
                variants={fadeInUp}
                whileHover={{ scale: 1.05 }}
              >
                <ContactIcon><PhoneOutlined /></ContactIcon>
                <ContactLabel>Phone</ContactLabel>
                <ContactValue>+91 8142359228</ContactValue>
              </ContactItem>
              <ContactItem
                href="https://www.linkedin.com/in/pavani-karrothu-8059a6257"
                target="_blank"
                id="contact-2"
                data-animate
                initial="hidden"
                animate={isVisible['contact-2'] ? 'visible' : 'hidden'}
                variants={fadeInUp}
                whileHover={{ scale: 1.05 }}
              >
                <ContactIcon><LinkedinOutlined /></ContactIcon>
                <ContactLabel>LinkedIn</ContactLabel>
                <ContactValue>Connect with me</ContactValue>
              </ContactItem>
            </ContactGrid>
          </Container>
        </Section>

        <Footer>
          <Container>
            <FooterContent>
              <p>&copy; 2026 Pavani Karrothu. Built with passion and React.</p>
              <SocialLinks>
                <SocialLink href="https://www.linkedin.com/in/pavani-karrothu-8059a6257" target="_blank" title="LinkedIn">
                  <LinkedinOutlined />
                </SocialLink>
                <SocialLink href="mailto:Karrothupavani228@gmail.com" title="Email">
                  <MailOutlined />
                </SocialLink>
                <SocialLink href="https://www.credly.com/badges/7c6fd90b-5982-479b-ae5d-c7c5b10446ed" target="_blank" title="Certification">
                  <TrophyOutlined />
                </SocialLink>
              </SocialLinks>
            </FooterContent>
          </Container>
        </Footer>
      </AppContainer>
    </ConfigProvider>
  );
}

export default App;
