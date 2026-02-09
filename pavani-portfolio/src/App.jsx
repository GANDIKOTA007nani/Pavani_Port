import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'framer-motion';
import {
  Layout,
  Menu,
  Button,
  Card,
  Tag,
  Timeline,
  Row,
  Col,
  Typography,
  Space,
} from 'antd';
import {
  GithubOutlined,
  LinkedinOutlined,
  MailOutlined,
  PhoneOutlined,
  CodeOutlined,
  DatabaseOutlined,
  CloudOutlined,
  ToolOutlined,
  SafetyOutlined,
  ExperimentOutlined,
  RocketOutlined,
  TrophyOutlined,
} from '@ant-design/icons';

const { Header, Content, Footer } = Layout;
const { Title, Paragraph, Text } = Typography;

// Styled Components
const StyledLayout = styled(Layout)`
  background: #0A0E27;
  min-height: 100vh;
`;

const AnimatedBackground = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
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

const StyledHeader = styled(Header)`
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(10, 14, 39, 0.8);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(108, 99, 255, 0.1);
  padding: 0 50px;
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (max-width: 768px) {
    padding: 0 20px;
  }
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

const StyledMenu = styled(Menu)`
  background: transparent;
  border: none;
  
  .ant-menu-item {
    color: #A1A1AA;
    
    &:hover {
      color: #8B7FFF;
    }
    
    &::after {
      border-bottom: 2px solid #6C63FF !important;
    }
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const StyledContent = styled(Content)`
  position: relative;
  z-index: 1;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 50px;

  @media (max-width: 768px) {
    padding: 0 20px;
  }
`;

const HeroSection = styled(motion.section)`
  min-height: 90vh;
  display: flex;
  align-items: center;
  padding: 4rem 0;
`;

const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 4rem;
  align-items: center;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`;

const HeroLabel = styled(motion.div)`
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

const HeroTitle = styled(motion.h1)`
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

const HeroSubtitle = styled(motion.p)`
  font-size: 1.25rem;
  color: #A1A1AA;
  margin-bottom: 2rem;
  max-width: 600px;
`;

const CTAButtons = styled(motion.div)`
  display: flex;
  gap: 1rem;
  margin-bottom: 3rem;

  @media (max-width: 640px) {
    flex-direction: column;
    
    button {
      width: 100%;
    }
  }
`;

const PrimaryButton = styled(Button)`
  height: 50px;
  padding: 0 2rem;
  border-radius: 50px;
  font-weight: 600;
  font-size: 1rem;
  background: linear-gradient(135deg, #6C63FF 0%, #8B7FFF 100%);
  border: none;
  box-shadow: 0 10px 30px rgba(108, 99, 255, 0.3);
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 15px 40px rgba(108, 99, 255, 0.3);
  }
`;

const SecondaryButton = styled(Button)`
  height: 50px;
  padding: 0 2rem;
  border-radius: 50px;
  font-weight: 600;
  font-size: 1rem;
  background: transparent;
  color: #E4E4E7;
  border: 2px solid rgba(108, 99, 255, 0.3);
  
  &:hover {
    border-color: #6C63FF;
    background: rgba(108, 99, 255, 0.1);
    color: #E4E4E7;
  }
`;

const StatsGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const StatCard = styled(Card)`
  text-align: center;
  background: rgba(26, 31, 58, 0.6);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(108, 99, 255, 0.1);
  border-radius: 20px;
  transition: all 0.3s;

  &:hover {
    border-color: #6C63FF;
    transform: translateY(-5px);
  }

  .ant-card-body {
    padding: 1.5rem;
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
  
  &:nth-child(1) { background: #FF5F56; }
  &:nth-child(2) { background: #FFBD2E; }
  &:nth-child(3) { background: #27C93F; }
`;

const CodeContent = styled.div`
  padding: 2rem;
  font-family: 'Courier New', monospace;
  font-size: 0.875rem;
  line-height: 1.8;
  color: #E4E4E7;
`;

const CodeLine = styled(motion.div)`
  .keyword { color: #FF79C6; }
  .function { color: #50FA7B; }
  .string { color: #F1FA8C; }
`;

const Section = styled(motion.section)`
  padding: 6rem 0;
`;

const SectionHeader = styled.div`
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

const SectionTitle = styled(Title)`
  &.ant-typography {
    font-family: 'Playfair Display', serif;
    font-size: 3rem;
    font-weight: 900;
    color: #E4E4E7;
    margin-bottom: 1rem;

    @media (max-width: 968px) {
      font-size: 2rem;
    }
  }
`;

const SectionSubtitle = styled(Paragraph)`
  &.ant-typography {
    font-size: 1.125rem;
    color: #A1A1AA;
    max-width: 600px;
    margin: 0 auto;
  }
`;

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
`;

const SkillCard = styled(motion(Card))`
  background: rgba(26, 31, 58, 0.6);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(108, 99, 255, 0.1);
  border-radius: 20px;
  position: relative;
  overflow: hidden;
  transition: all 0.3s;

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

  .ant-card-body {
    padding: 2rem;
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

const SkillTitle = styled(Title)`
  &.ant-typography {
    font-size: 1.5rem;
    color: #E4E4E7;
    margin-bottom: 1rem;
  }
`;

const SkillTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const SkillTag = styled(Tag)`
  padding: 0.5rem 1rem;
  background: rgba(108, 99, 255, 0.1);
  border: 1px solid rgba(108, 99, 255, 0.2);
  border-radius: 50px;
  color: #A1A1AA;
  transition: all 0.3s;
  cursor: default;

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

const ExperienceCard = styled(Card)`
  background: rgba(26, 31, 58, 0.6);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(108, 99, 255, 0.1);
  border-radius: 20px;
  transition: all 0.3s;

  &:hover {
    border-color: #6C63FF;
    transform: translateX(10px);
  }

  .ant-card-body {
    padding: 2rem;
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

const ExperienceTitle = styled(Title)`
  &.ant-typography {
    font-size: 1.5rem;
    font-weight: 700;
    color: #E4E4E7;
    margin-bottom: 0.25rem;
  }
`;

const ExperienceCompany = styled.div`
  color: #8B7FFF;
  font-weight: 600;
`;

const ExperienceDate = styled(Tag)`
  padding: 0.5rem 1rem;
  background: rgba(108, 99, 255, 0.1);
  border-radius: 50px;
  color: #A1A1AA;
  border: none;
`;

const ExperienceList = styled.ul`
  list-style: none;
  margin-top: 1rem;
  padding: 0;

  li {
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

const ProjectCard = styled(motion(Card))`
  background: rgba(26, 31, 58, 0.6);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(108, 99, 255, 0.1);
  border-radius: 20px;
  overflow: hidden;
  position: relative;
  transition: all 0.3s;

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

  .ant-card-body {
    padding: 2rem;
  }
`;

const ProjectHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 1rem;
`;

const ProjectTitle = styled(Title)`
  &.ant-typography {
    font-size: 1.5rem;
    font-weight: 700;
    color: #E4E4E7;
    margin-bottom: 0.5rem;
  }
`;

const ProjectDate = styled(Tag)`
  padding: 0.25rem 0.75rem;
  background: rgba(108, 99, 255, 0.1);
  border-radius: 50px;
  color: #A1A1AA;
  font-size: 0.875rem;
  border: none;
`;

const ProjectDescription = styled(Paragraph)`
  &.ant-typography {
    color: #A1A1AA;
    margin-bottom: 1.5rem;
    line-height: 1.7;
  }
`;

const ProjectTech = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const TechBadge = styled(Tag)`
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
`;

const ContactCard = styled(motion(Card))`
  text-align: center;
  background: rgba(26, 31, 58, 0.6);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(108, 99, 255, 0.1);
  border-radius: 20px;
  transition: all 0.3s;
  cursor: pointer;

  &:hover {
    border-color: #6C63FF;
    transform: translateY(-5px);
  }

  .ant-card-body {
    padding: 2rem;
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

const StyledFooter = styled(Footer)`
  background: transparent;
  border-top: 1px solid rgba(108, 99, 255, 0.1);
  text-align: center;
  color: #A1A1AA;
  position: relative;
  z-index: 1;
`;

const FooterContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 2rem;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 50px;

  @media (max-width: 768px) {
    padding: 0 20px;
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
  transition: all 0.3s;

  &:hover {
    background: #6C63FF;
    border-color: #6C63FF;
    transform: translateY(-3px);
    color: #fff;
  }
`;

// Animation Variants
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

// Component to handle scroll animations
const AnimatedSection = ({ children, ...props }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={fadeInUp}
      {...props}
    >
      {children}
    </motion.div>
  );
};

function App() {
  const [current, setCurrent] = useState('about');

  const menuItems = [
    { key: 'about', label: 'About' },
    { key: 'skills', label: 'Skills' },
    { key: 'experience', label: 'Experience' },
    { key: 'projects', label: 'Projects' },
    { key: 'contact', label: 'Contact' },
  ];

  const scrollToSection = (key) => {
    const element = document.getElementById(key);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleMenuClick = (e) => {
    setCurrent(e.key);
    scrollToSection(e.key);
  };

  useEffect(() => {
    // Add Google Fonts
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);

  const skills = [
    {
      icon: <CodeOutlined />,
      title: 'Frontend Development',
      tags: ['React.js', 'Next.js', 'React Native', 'JavaScript ES6+', 'HTML5', 'CSS3', 'Ant Design', 'Material UI', 'Bootstrap']
    },
    {
      icon: <ToolOutlined />,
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
      icon: <ExperimentOutlined />,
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
      achievements: [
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
      achievements: [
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

  return (
    <StyledLayout>
      <AnimatedBackground />
      
      <StyledHeader>
        <Logo>PK.</Logo>
        <StyledMenu
          mode="horizontal"
          selectedKeys={[current]}
          items={menuItems}
          onClick={handleMenuClick}
        />
      </StyledHeader>

      <StyledContent>
        {/* Hero Section */}
        <HeroSection id="about">
          <HeroGrid>
            <div>
              <HeroLabel
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                ✨ Available for opportunities
              </HeroLabel>
              
              <HeroTitle
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Pavani Karrothu
              </HeroTitle>
              
              <HeroSubtitle
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                Full-Stack Developer crafting scalable, user-centric applications with expertise in React, Node.js, and ERP systems. 
                Bridging the gap between elegant frontend experiences and robust backend architecture.
              </HeroSubtitle>
              
              <CTAButtons
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <PrimaryButton 
                  size="large" 
                  type="primary"
                  onClick={() => scrollToSection('contact')}
                >
                  Let's Connect →
                </PrimaryButton>
                <SecondaryButton 
                  size="large"
                  href="https://www.linkedin.com/in/pavani-karrothu-8059a6257"
                  target="_blank"
                >
                  View LinkedIn
                </SecondaryButton>
              </CTAButtons>
              
              <StatsGrid
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <StatCard bordered={false}>
                  <StatNumber>3+</StatNumber>
                  <StatLabel>Years Experience</StatLabel>
                </StatCard>
                <StatCard bordered={false}>
                  <StatNumber>8+</StatNumber>
                  <StatLabel>Major Projects</StatLabel>
                </StatCard>
                <StatCard bordered={false}>
                  <StatNumber>100%</StatNumber>
                  <StatLabel>Client Satisfaction</StatLabel>
                </StatCard>
              </StatsGrid>
            </div>

            <CodeWindow
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <CodeHeader>
                <CodeDot />
                <CodeDot />
                <CodeDot />
              </CodeHeader>
              <CodeContent>
                <CodeLine
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  <span className="keyword">const</span> <span className="function">developer</span> = {'{'}
                </CodeLine>
                <CodeLine
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                >
                  &nbsp;&nbsp;name: <span className="string">"Pavani Karrothu"</span>,
                </CodeLine>
                <CodeLine
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.9 }}
                >
                  &nbsp;&nbsp;role: <span className="string">"Full-Stack Developer"</span>,
                </CodeLine>
                <CodeLine
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 1.1 }}
                >
                  &nbsp;&nbsp;skills: [<span className="string">"React"</span>, <span className="string">"Node.js"</span>, <span className="string">"ERP"</span>],
                </CodeLine>
                <CodeLine
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 1.3 }}
                >
                  &nbsp;&nbsp;passion: <span className="string">"Building impactful solutions"</span>
                </CodeLine>
                <CodeLine
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 1.5 }}
                >
                  {'}'};
                </CodeLine>
              </CodeContent>
            </CodeWindow>
          </HeroGrid>
        </HeroSection>

        {/* Skills Section */}
        <Section id="skills">
          <AnimatedSection>
            <SectionHeader>
              <SectionLabel>Technical Arsenal</SectionLabel>
              <SectionTitle level={2}>Skills & Expertise</SectionTitle>
              <SectionSubtitle>
                A comprehensive toolkit for building modern, scalable applications from frontend to backend
              </SectionSubtitle>
            </SectionHeader>
          </AnimatedSection>

          <SkillsGrid>
            {skills.map((skill, index) => (
              <AnimatedSection key={index}>
                <SkillCard
                  bordered={false}
                  whileHover={{ y: -5 }}
                >
                  <SkillIcon>{skill.icon}</SkillIcon>
                  <SkillTitle level={4}>{skill.title}</SkillTitle>
                  <SkillTags>
                    {skill.tags.map((tag, tagIndex) => (
                      <SkillTag key={tagIndex}>{tag}</SkillTag>
                    ))}
                  </SkillTags>
                </SkillCard>
              </AnimatedSection>
            ))}
          </SkillsGrid>
        </Section>

        {/* Experience Section */}
        <Section id="experience">
          <AnimatedSection>
            <SectionHeader>
              <SectionLabel>Career Journey</SectionLabel>
              <SectionTitle level={2}>Professional Experience</SectionTitle>
              <SectionSubtitle>
                Building enterprise solutions and delivering value through innovative technology
              </SectionSubtitle>
            </SectionHeader>
          </AnimatedSection>

          <ExperienceTimeline>
            {experiences.map((exp, index) => (
              <AnimatedSection key={index}>
                <ExperienceItem>
                  <ExperienceMarker>{exp.icon}</ExperienceMarker>
                  <ExperienceCard bordered={false}>
                    <ExperienceHeader>
                      <div>
                        <ExperienceTitle level={4}>{exp.title}</ExperienceTitle>
                        <ExperienceCompany>{exp.company}</ExperienceCompany>
                      </div>
                      <ExperienceDate>{exp.date}</ExperienceDate>
                    </ExperienceHeader>
                    <ExperienceList>
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex}>{achievement}</li>
                      ))}
                    </ExperienceList>
                  </ExperienceCard>
                </ExperienceItem>
              </AnimatedSection>
            ))}
          </ExperienceTimeline>
        </Section>

        {/* Projects Section */}
        <Section id="projects">
          <AnimatedSection>
            <SectionHeader>
              <SectionLabel>Portfolio</SectionLabel>
              <SectionTitle level={2}>Featured Projects</SectionTitle>
              <SectionSubtitle>
                Real-world applications solving complex business challenges
              </SectionSubtitle>
            </SectionHeader>
          </AnimatedSection>

          <ProjectsGrid>
            {projects.map((project, index) => (
              <AnimatedSection key={index}>
                <ProjectCard
                  bordered={false}
                  whileHover={{ y: -10 }}
                >
                  <ProjectHeader>
                    <div>
                      <ProjectTitle level={4}>{project.title}</ProjectTitle>
                    </div>
                    <ProjectDate>{project.date}</ProjectDate>
                  </ProjectHeader>
                  <ProjectDescription>{project.description}</ProjectDescription>
                  <ProjectTech>
                    {project.tech.map((tech, techIndex) => (
                      <TechBadge key={techIndex}>{tech}</TechBadge>
                    ))}
                  </ProjectTech>
                </ProjectCard>
              </AnimatedSection>
            ))}
          </ProjectsGrid>
        </Section>

        {/* Contact Section */}
        <Section id="contact">
          <AnimatedSection>
            <SectionHeader>
              <SectionLabel>Get In Touch</SectionLabel>
              <SectionTitle level={2}>Let's Build Something Amazing</SectionTitle>
              <SectionSubtitle>
                Open to exciting opportunities and collaborations. Feel free to reach out!
              </SectionSubtitle>
            </SectionHeader>
          </AnimatedSection>

          <ContactGrid>
            <AnimatedSection>
              <ContactCard
                bordered={false}
                whileHover={{ y: -5 }}
                onClick={() => window.location.href = 'mailto:Karrothupavani228@gmail.com'}
              >
                <ContactIcon>
                  <MailOutlined />
                </ContactIcon>
                <ContactLabel>Email</ContactLabel>
                <ContactValue>Karrothupavani228@gmail.com</ContactValue>
              </ContactCard>
            </AnimatedSection>

            <AnimatedSection>
              <ContactCard
                bordered={false}
                whileHover={{ y: -5 }}
                onClick={() => window.location.href = 'tel:+918142359228'}
              >
                <ContactIcon>
                  <PhoneOutlined />
                </ContactIcon>
                <ContactLabel>Phone</ContactLabel>
                <ContactValue>+91 8142359228</ContactValue>
              </ContactCard>
            </AnimatedSection>

            <AnimatedSection>
              <ContactCard
                bordered={false}
                whileHover={{ y: -5 }}
                onClick={() => window.open('https://www.linkedin.com/in/pavani-karrothu-8059a6257', '_blank')}
              >
                <ContactIcon>
                  <LinkedinOutlined />
                </ContactIcon>
                <ContactLabel>LinkedIn</ContactLabel>
                <ContactValue>Connect with me</ContactValue>
              </ContactCard>
            </AnimatedSection>
          </ContactGrid>
        </Section>
      </StyledContent>

      <StyledFooter>
        <FooterContent>
          <Text style={{ color: '#A1A1AA' }}>
            © 2026 Pavani Karrothu. Built with passion and React.
          </Text>
          <SocialLinks>
            <SocialLink 
              href="https://www.linkedin.com/in/pavani-karrothu-8059a6257" 
              target="_blank"
              title="LinkedIn"
            >
              <LinkedinOutlined />
            </SocialLink>
            <SocialLink 
              href="mailto:Karrothupavani228@gmail.com"
              title="Email"
            >
              <MailOutlined />
            </SocialLink>
            <SocialLink 
              href="https://www.credly.com/badges/7c6fd90b-5982-479b-ae5d-c7c5b10446ed" 
              target="_blank"
              title="Certification"
            >
              <TrophyOutlined />
            </SocialLink>
          </SocialLinks>
        </FooterContent>
      </StyledFooter>
    </StyledLayout>
  );
}

export default App;