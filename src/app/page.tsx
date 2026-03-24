'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  GraduationCap,
  Award,
  MapPin,
  Mail,
  Phone,
  Linkedin,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  BookOpen,
  Brain,
  Cpu,
  Globe,
  Users,
  Zap,
  Cloud,
  Radio,
  Network,
  Shield,
  Target,
  Rocket,
  Menu,
  X,
  Sun,
  Moon,
  Code,
  Database,
  Layers,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import ChatBot from '@/components/ChatBot';

// Personal Data
const personalInfo = {
  name: 'Tamer Alaa',
  title: 'Agentic AI Book Author & Transformation Leader | Director, Technical Pre-Sales',
  company: 'Nokia',
  location: 'Cairo, Egypt',
  email: 'tamer.alaaeldine@gmail.com',
  phone: '+201022322378',
  linkedin: 'https://www.linkedin.com/in/tamer-alaa-23914619',
  summary:
    "With 25 years of extensive experience in the tech industry, I specialize in project and team management, particularly within telecommunications. As a 6G Assistant Program Manager PMO, I drive innovation through program process automation and spearhead initiatives in automation and AI/ML, including LLM & Agentic AI, to boost productivity and growth. My expertise in leading Telecom RFP/RFQ processes has enhanced client satisfaction and revenue in the MEA region. Passionate about integrating cutting-edge technology to optimize operations, I am dedicated to advancing meaningful transformation within the telecommunications and IT sectors.",
};

// Work Experience
const experiences = [
  {
    id: 1,
    company: 'Nokia Egypt',
    role: 'MEA MN Deploy Digital Transformation Software Engineering Manager',
    period: 'Apr 2025 - Present',
    current: true,
    achievements: [
      'Agile Transformation & Strategy: Orchestrated the transition to a unified agile framework, directly aligning the engineering department\'s output with overarching corporate strategy',
      'Process Engineering & Performance: Engineered substantial gains in deployment velocity and system stability by performing root-cause analysis of CI/CD bottlenecks',
      'End-to-End Delivery Ownership: Directed the entire software value stream, from product ownership to overseeing the complete deployment lifecycle on the Nokia Cloud platform',
      'AI-Driven Management: Pioneered the adoption of Agentic AI frameworks including VLLM-powered object recognition, Agentic RAG, Text-to-SQL RAG systems, and Multi-agent frameworks',
      'Innovation & Culture: Cultivated a high-performance engineering culture by championing change initiatives',
    ],
  },
  {
    id: 2,
    company: 'Nokia Egypt',
    role: 'MEA PM/TM Stream Manager',
    period: 'Apr 2020 - Present',
    current: false,
    achievements: [
      'Led and managed cross-functional teams, enhancing performance and optimizing resource capacity',
      'Developed and implemented strategic plans for resource allocation',
      'Spearheaded initiatives for cost-saving and financial management',
      'Championed data governance and automation initiatives',
      'Proactively identified opportunities for automation and AI/ML integration',
    ],
  },
  {
    id: 3,
    company: 'Nokia Bell Labs',
    role: '6GTPL Program PMO',
    period: 'July 2023 - Dec 2025',
    current: false,
    achievements: [
      'Delivered operational excellence by implementing and optimizing methodologies',
      'Ensured transparency and effective communication across the program',
      'Created the Program Method of Operations (MoO) and related program framework',
      'Managed and prepared comprehensive reports including the Nokia 6G Leadership Index',
    ],
  },
  {
    id: 4,
    company: 'Nokia Egypt',
    role: 'Cloud RAN Solution Architect',
    period: 'July 2019 - Apr 2020',
    current: false,
    achievements: [
      'Provided strategic advice to customers and enhanced end-user comprehension',
      'Developed, refined, and implemented Cloud RAN network solutions for clients',
    ],
  },
  {
    id: 5,
    company: 'Nokia UAE',
    role: 'Senior Regional Pre-Sales Manager',
    period: 'June 2008 - July 2019',
    current: false,
    achievements: [
      'Led the MEA Tiger Team for 5G Deploy SPS Services',
      'Increased portfolio sales by identifying client needs and providing tailored solutions',
      'Developed Go-to-Market strategies and differentiated value-based positioning',
      'Secured multi-million dollar deals for Nokia (SRAN Expansion for Mobinil Egypt, 2G Expansion for Telenor Pakistan, 2G swap for Vodacom South Africa)',
      'Successfully implemented the "Driving Behavior Analytics" project with Dubai Police',
      'Exceeded order intake targets by 20%',
    ],
  },
  {
    id: 6,
    company: 'Alcatel-Lucent Egypt',
    role: 'Head of Technical Support',
    period: 'Jan 2007 - June 2008',
    current: false,
    achievements: [
      'Talent management covering hiring, training, development, and appraisal',
      'Created several new services like software care audits',
    ],
  },
  {
    id: 7,
    company: 'Alcatel-Lucent Egypt',
    role: 'Technical/Project Manager',
    period: 'Aug 2000 - June 2008',
    current: false,
    achievements: [
      'Oversaw projects involving the installation and activation of 2G and 3G networks',
      'Handled timely delivery of equipment and coordinated deployment of personnel across MEA region',
    ],
  },
];

// Education
const education = [
  {
    degree: 'Master of Business Administration (MBA)',
    period: 'Expected 2030',
    icon: GraduationCap,
  },
  {
    degree: 'Bachelor of Science in Electrical/Electronics Engineering',
    period: 'Sep 1995 - Aug 2000',
    icon: GraduationCap,
  },
  {
    degree: 'Manchester Business School',
    period: 'Executive Education',
    icon: Award,
  },
];

// Certifications
const certifications = [
  { name: 'Project Management Professionals (PMP)', year: '2010', icon: Target },
  { name: 'Deep Learning by Andrew NG (Coursera)', year: '2018', icon: Brain },
  { name: 'Blockchain for Business (The Linux Foundation)', year: '2018', icon: Layers },
  { name: 'IBM Blockchain Foundation Developer', year: '2018', icon: Database },
  { name: 'NOKIA 5G Certified E2E', year: '2018', icon: Radio },
  { name: 'Microsoft Azure Fundamentals', year: '2022', icon: Cloud },
  { name: 'Microsoft Azure AI Fundamentals', year: '2022', icon: Brain },
  { name: 'AWS Partner: Cloud Economics Accreditation', year: '2022', icon: Cloud },
  { name: 'Microsoft Power Platform Fundamentals', year: '2023', icon: Zap },
  { name: 'End-to-End Machine Learning with TensorFlow on GCP', year: '2019', icon: Cpu },
];

// Skills
const skills = {
  languages: [
    { name: 'English', level: 95 },
    { name: 'Arabic', level: 100 },
    { name: 'French', level: 80 },
  ],
  programming: [
    { name: 'Python', level: 85 },
    { name: 'JavaScript', level: 75 },
  ],
  technical: [
    { name: 'AI/ML', level: 90 },
    { name: 'LLM', level: 88 },
    { name: 'Agentic AI', level: 92 },
    { name: 'RAG', level: 88 },
    { name: '5G/6G', level: 90 },
    { name: 'Cloud RAN', level: 85 },
    { name: 'Telecom', level: 95 },
  ],
  leadership: [
    { name: 'Project Management', level: 95 },
    { name: 'Team Management', level: 95 },
    { name: 'Strategic Planning', level: 90 },
    { name: 'Digital Transformation', level: 92 },
  ],
};

const skillCategories = [
  { title: 'Languages', skills: skills.languages, icon: Globe },
  { title: 'Programming', skills: skills.programming, icon: Code },
  { title: 'Technical', skills: skills.technical, icon: Cpu },
  { title: 'Leadership', skills: skills.leadership, icon: Users },
];

// Achievements
const achievements = [
  {
    title: 'UN Trainer for Gen AI',
    description:
      'Delivered "Generative AI" Training to candidates of the UN Program "UN Women initiative" as part of collaboration between UN & Nokia',
    icon: Users,
    color: 'from-teal-500 to-emerald-600',
  },
  {
    title: 'Agentic AI Book Author',
    description: 'Written & published "The Rise of AI Agents: Transforming Work and Society"',
    icon: BookOpen,
    color: 'from-amber-500 to-orange-600',
  },
];

// Navigation items
const navItems = [
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Education', href: '#education' },
  { name: 'Skills', href: '#skills' },
  { name: 'Achievements', href: '#achievements' },
];

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [expandedExperience, setExpandedExperience] = useState<number[]>([1]);
  const [currentYear, setCurrentYear] = useState(2025);

  // Prevent hydration mismatch - check if we're on client
  useEffect(() => {
    setMounted(true);
    setCurrentYear(new Date().getFullYear());
  }, []);

  const toggleExperience = (id: number) => {
    setExpandedExperience((prev) =>
      prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]
    );
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-teal-50 dark:from-slate-950 dark:via-slate-900 dark:to-teal-950" />
        {mounted && (
          <>
            <motion.div
              className="absolute -top-40 -right-40 w-80 h-80 bg-teal-200 dark:bg-teal-900 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-3xl opacity-70"
              animate={{
                x: [0, 50, 0],
                y: [0, 30, 0],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.div
              className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-200 dark:bg-emerald-900 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-3xl opacity-70"
              animate={{
                x: [0, -50, 0],
                y: [0, -30, 0],
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.div
              className="absolute top-1/2 left-1/2 w-60 h-60 bg-amber-100 dark:bg-amber-900 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-3xl opacity-50"
              animate={{
                x: ['-50%', '-30%', '-50%'],
                y: ['-50%', '-60%', '-50%'],
              }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </>
        )}
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="font-bold text-xl bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent"
            >
              Tamer Alaa
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.name}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => scrollToSection(item.href)}
                  className="text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                >
                  {item.name}
                </motion.button>
              ))}
              <motion.button
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden items-center gap-2">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-full bg-slate-100 dark:bg-slate-800"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800"
            >
              <div className="px-4 py-4 space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    className="block w-full text-left px-4 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-gradient-to-br from-teal-400 to-emerald-600 p-1">
                <div className="w-full h-full rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden">
                  <img
                    src="/profile.jpg"
                    alt="Tamer Alaa"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.parentElement!.innerHTML = `<div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-teal-400 to-emerald-600"><span class="text-white text-5xl font-bold">TA</span></div>`;
                    }}
                  />
                </div>
              </div>
              <motion.div
                className="absolute -bottom-2 -right-2 bg-white dark:bg-slate-800 rounded-full px-4 py-2 shadow-lg border border-slate-200 dark:border-slate-700"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <span className="text-sm font-medium text-teal-600 dark:text-teal-400">
                  25+ Years Experience
                </span>
              </motion.div>
            </motion.div>

            {/* Hero Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex-1 text-center lg:text-left"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-4">
                Tamer Alaa
              </h1>
              <p className="text-lg sm:text-xl text-teal-600 dark:text-teal-400 font-medium mb-4">
                {personalInfo.title}
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-6">
                <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                  <Briefcase className="w-4 h-4 text-teal-500" />
                  {personalInfo.company}
                </span>
                <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                  <MapPin className="w-4 h-4 text-teal-500" />
                  {personalInfo.location}
                </span>
              </div>

              {/* Contact Buttons */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                <Button
                  asChild
                  className="bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700"
                >
                  <a href={`mailto:${personalInfo.email}`}>
                    <Mail className="w-4 h-4 mr-2" />
                    Email Me
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-4 h-4 mr-2" />
                    LinkedIn
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href={`tel:${personalInfo.phone}`}>
                    <Phone className="w-4 h-4 mr-2" />
                    Call
                  </a>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-8 text-center">
              About Me
            </h2>
            <Card className="max-w-4xl mx-auto">
              <CardContent className="p-6 sm:p-8">
                <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                  {personalInfo.summary}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
                  <div className="text-center p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                    <div className="text-3xl font-bold text-teal-600 dark:text-teal-400">25+</div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">Years Experience</div>
                  </div>
                  <div className="text-center p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                    <div className="text-3xl font-bold text-teal-600 dark:text-teal-400">6G</div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">Program PMO</div>
                  </div>
                  <div className="text-center p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                    <div className="text-3xl font-bold text-teal-600 dark:text-teal-400">MEA</div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">Region Coverage</div>
                  </div>
                  <div className="text-center p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                    <div className="text-3xl font-bold text-teal-600 dark:text-teal-400">AI</div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">Book Author</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-8 text-center">
              Experience
            </h2>

            <div className="relative max-w-4xl mx-auto">
              {/* Timeline line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal-500 via-emerald-500 to-teal-500 transform md:-translate-x-1/2" />

              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative pl-12 md:pl-0 mb-8 ${
                    index % 2 === 0 ? 'md:pr-[50%] md:text-right' : 'md:pl-[50%] md:text-left'
                  }`}
                >
                  {/* Timeline dot */}
                  <div
                    className={`absolute left-2.5 md:left-1/2 w-3 h-3 rounded-full bg-teal-500 transform md:-translate-x-1/2 mt-2 ${
                      exp.current ? 'ring-4 ring-teal-200 dark:ring-teal-900' : ''
                    }`}
                  />

                  <Card
                    className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                      index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
                    }`}
                    onClick={() => toggleExperience(exp.id)}
                  >
                    <CardHeader className="pb-2">
                      <div
                        className={`flex items-start gap-3 ${
                          index % 2 === 0 ? 'md:flex-row-reverse' : ''
                        }`}
                      >
                        <div className="flex-1">
                          <CardTitle className="text-lg text-slate-900 dark:text-white">
                            {exp.role}
                          </CardTitle>
                          <div
                            className={`flex items-center gap-2 mt-1 ${
                              index % 2 === 0 ? 'md:justify-end' : ''
                            }`}
                          >
                            <span className="text-teal-600 dark:text-teal-400 font-medium">
                              {exp.company}
                            </span>
                            {exp.current && (
                              <Badge className="bg-gradient-to-r from-teal-500 to-emerald-600">
                                Current
                              </Badge>
                            )}
                          </div>
                          <p
                            className={`text-sm text-slate-500 dark:text-slate-400 mt-1 ${
                              index % 2 === 0 ? 'md:text-right' : ''
                            }`}
                          >
                            {exp.period}
                          </p>
                        </div>
                        <Button variant="ghost" size="sm" className="flex-shrink-0">
                          {expandedExperience.includes(exp.id) ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </CardHeader>

                    <AnimatePresence>
                      {expandedExperience.includes(exp.id) && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <CardContent className="pt-0">
                            <ul
                              className={`space-y-2 ${
                                index % 2 === 0 ? 'md:text-right' : ''
                              }`}
                            >
                              {exp.achievements.map((achievement, i) => (
                                <li
                                  key={i}
                                  className={`text-sm text-slate-600 dark:text-slate-300 ${
                                    index % 2 === 0 ? 'md:ml-auto' : ''
                                  }`}
                                >
                                  <span className="text-teal-500 mr-2">•</span>
                                  {achievement}
                                </li>
                              ))}
                            </ul>
                          </CardContent>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-8 text-center">
              Education & Certifications
            </h2>

            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {/* Education */}
              <div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-teal-500" />
                  Education
                </h3>
                <div className="space-y-4">
                  {education.map((edu, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="hover:shadow-lg transition-shadow">
                        <CardContent className="p-4 flex items-start gap-4">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-400 to-emerald-600 flex items-center justify-center flex-shrink-0">
                            <edu.icon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-slate-900 dark:text-white">
                              {edu.degree}
                            </h4>
                            <p className="text-sm text-slate-500 dark:text-slate-400">{edu.period}</p>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-teal-500" />
                  Certifications
                </h3>
                <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                  {certifications.map((cert, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Card className="hover:shadow-lg transition-shadow">
                        <CardContent className="p-4 flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0">
                            <cert.icon className="w-5 h-5 text-teal-500" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-slate-900 dark:text-white truncate">
                              {cert.name}
                            </h4>
                            <p className="text-sm text-slate-500 dark:text-slate-400">{cert.year}</p>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-8 text-center">
              Skills
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {skillCategories.map((category, index) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-emerald-600 flex items-center justify-center">
                          <category.icon className="w-4 h-4 text-white" />
                        </div>
                        {category.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {category.skills.map((skill) => (
                        <div key={skill.name}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-slate-700 dark:text-slate-300">{skill.name}</span>
                            <span className="text-slate-500 dark:text-slate-400">{skill.level}%</span>
                          </div>
                          <Progress value={skill.level} className="h-2" />
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Skill Tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-12 text-center"
            >
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                Key Expertise Areas
              </h3>
              <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
                {[
                  'Agentic AI',
                  'Multi-Agent Frameworks',
                  'RAG Systems',
                  'VLLM',
                  '6G Technology',
                  'Cloud RAN',
                  'Digital Transformation',
                  'Strategic Planning',
                  'Team Leadership',
                  'Pre-Sales',
                  'Telecom RFP/RFQ',
                  'Project Management',
                ].map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="px-4 py-2 text-sm bg-gradient-to-r from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 hover:from-teal-100 hover:to-emerald-100 dark:hover:from-teal-900 dark:hover:to-emerald-900 transition-all cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-8 text-center">
              Special Achievements
            </h2>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                >
                  <Card className="h-full overflow-hidden hover:shadow-xl transition-all duration-300 group">
                    <div
                      className={`h-2 bg-gradient-to-r ${achievement.color}`}
                    />
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div
                          className={`w-14 h-14 rounded-xl bg-gradient-to-r ${achievement.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}
                        >
                          <achievement.icon className="w-7 h-7 text-white" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                            {achievement.title}
                          </h3>
                          <p className="text-slate-600 dark:text-slate-300">
                            {achievement.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-6">
            <h3 className="text-xl font-bold bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent mb-2">
              Tamer Alaa
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              Agentic AI Book Author & Transformation Leader
            </p>
          </div>
          <div className="flex justify-center gap-4 mb-6">
            <Button variant="ghost" size="sm" asChild>
              <a href={`mailto:${personalInfo.email}`}>
                <Mail className="w-4 h-4 mr-2" />
                Email
              </a>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-4 h-4 mr-2" />
                LinkedIn
              </a>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <a href={`tel:${personalInfo.phone}`}>
                <Phone className="w-4 h-4 mr-2" />
                Phone
              </a>
            </Button>
          </div>
          <Separator className="my-6" />
          <p className="text-sm text-slate-500 dark:text-slate-400">
            © {currentYear} Tamer Alaa. All rights reserved.
          </p>
        </div>
      </footer>

      {/* ChatBot */}
      <ChatBot />
    </div>
  );
}
