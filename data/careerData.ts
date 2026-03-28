
import { CareerNode } from '../types';

const defaultDetails = (label: string, type: 'art' | 'code' | 'logic' | 'voice' | 'speed' = 'logic') => ({
  overview: `A professional path dedicated to excellence in ${label}.`,
  skills: ['Strategic Planning', 'Domain Expertise', 'Adaptive Thinking', 'Technical Proficiency'],
  roadmap: ['Foundational Education', 'Specialized Certification', 'Advanced Project Portfolio', 'Professional Practice & Networking'],
  exams: ['Entrance Evaluation', 'Professional Licensing', 'Global Certifications'],
  resources: ['Industry Journals', 'Soulmate AI Learning Path', 'Global Mentor Network'],
  salary: '6-60 LPA',
  stability: '90%',
  satisfaction: '88%',
  growthPotential: 'Exponential',
  aiImpact: 'Complementary / Low Risk',
  remoteFriendly: true,
  validationType: type
});

export const careerTreeData: CareerNode[] = [
  {
    id: 'universal-root',
    label: 'Begin Your Journey',
    description: 'The starting point of your professional evolution.',
    type: 'category',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&h=250&fit=crop',
    children: [
      {
        id: 'academic-root',
        label: 'Academic & Science',
        type: 'branch',
        children: [
          {
            id: 'edu-academic-1',
            label: 'Education & Academics',
            type: 'branch',
            children: [
              {
                id: 'arts-humanities',
                label: 'Arts & Humanities',
                type: 'branch',
                children: [
                  { id: 'psychology-leaf', label: 'Psychology', type: 'leaf', details: defaultDetails('Psychology', 'logic') },
                  { id: 'philosophy-leaf', label: 'Philosophy', type: 'leaf', details: defaultDetails('Philosophy', 'logic') },
                  { id: 'history-leaf', label: 'History', type: 'leaf', details: defaultDetails('History', 'logic') }
                ]
              },
              {
                id: 'pure-science',
                label: 'Pure & Applied Science',
                type: 'branch',
                children: [
                  { id: 'quantum-physics-leaf', label: 'Quantum Physics', type: 'leaf', details: defaultDetails('Quantum Physics', 'logic') },
                  { id: 'genetics-leaf', label: 'Genetics', type: 'leaf', details: defaultDetails('Genetics', 'logic') },
                  { id: 'microbiology-leaf', label: 'Microbiology', type: 'leaf', details: defaultDetails('Microbiology', 'logic') }
                ]
              }
            ]
          },
          {
            id: 'science-research-space',
            label: 'Science, Research & Space',
            type: 'branch',
            children: [
              { id: 'rocket-eng-leaf', label: 'Rocket Engineer', type: 'leaf', details: defaultDetails('Rocket Engineering', 'code') },
              { id: 'space-scientist-leaf', label: 'Space Scientist', type: 'leaf', details: defaultDetails('Space Science', 'logic') },
              { id: 'astronaut-research-leaf', label: 'Astronaut (Research)', type: 'leaf', details: defaultDetails('Astronautics', 'speed') }
            ]
          },
          {
            id: 'edu-teaching-root',
            label: 'Education & Teaching',
            type: 'branch',
            children: [
              { id: 'college-prof-leaf', label: 'College Professor', type: 'leaf', details: defaultDetails('Higher Education', 'logic') },
              { id: 'edu-consultant-leaf', label: 'Edu-Consultant', type: 'leaf', details: defaultDetails('Educational Consulting', 'logic') }
            ]
          }
        ]
      },
      {
        id: 'tech-eng-root',
        label: 'Engineering & Technology',
        type: 'branch',
        children: [
          {
            id: 'core-eng-branch',
            label: 'Core Engineering',
            type: 'branch',
            children: [
              { id: 'mech-eng-leaf', label: 'Mechanical Engineering', type: 'leaf', details: defaultDetails('Mechanical Eng', 'logic') },
              { id: 'civil-eng-leaf', label: 'Civil Engineering', type: 'leaf', details: defaultDetails('Civil Eng', 'logic') }
            ]
          },
          {
            id: 'comp-digital-tech',
            label: 'Computer & Digital Tech',
            type: 'branch',
            children: [
              { id: 'ai-ml-leaf', label: 'AI & Machine Learning', type: 'leaf', details: defaultDetails('AI/ML', 'code') },
              { id: 'cloud-comp-leaf', label: 'Cloud Computing', type: 'leaf', details: defaultDetails('Cloud Architect', 'code') },
              { id: 'quantum-comp-leaf', label: 'Quantum Computing', type: 'leaf', details: defaultDetails('Quantum Comp', 'code') }
            ]
          },
          {
            id: 'frontier-tech-branch',
            label: 'Emerging & Frontier Tech',
            type: 'branch',
            children: [
              { id: 'robotics-leaf', label: 'Robotics Specialist', type: 'leaf', details: defaultDetails('Robotics', 'code') },
              { id: 'iot-leaf', label: 'Internet of Things (IoT)', type: 'leaf', details: defaultDetails('IoT', 'code') }
            ]
          }
        ]
      },
      {
        id: 'med-health-root',
        label: 'Medical & Healthcare',
        type: 'branch',
        children: [
          {
            id: 'clinical-branch',
            label: 'Clinical Careers',
            type: 'branch',
            children: [
              { id: 'mbbs-leaf', label: 'Doctor (MBBS)', type: 'leaf', details: defaultDetails('Medicine', 'logic') },
              { id: 'surgeon-leaf', label: 'Surgeon', type: 'leaf', details: defaultDetails('Surgery', 'logic') },
              { id: 'neurologist-leaf', label: 'Neurologist', type: 'leaf', details: defaultDetails('Neurology', 'logic') }
            ]
          },
          {
            id: 'allied-health-branch',
            label: 'Allied Health Sciences',
            type: 'branch',
            children: [
              { id: 'physio-leaf', label: 'Physiotherapy', type: 'leaf', details: defaultDetails('Physiotherapy', 'logic') },
              { id: 'pharmacy-leaf', label: 'Pharmacy', type: 'leaf', details: defaultDetails('Pharmacy', 'logic') }
            ]
          }
        ]
      },
      {
        id: 'creative-arts-root',
        label: 'Creative & Entertainment',
        type: 'branch',
        children: [
          {
            id: 'creative-design-1',
            label: 'Creative & Design',
            type: 'branch',
            children: [
              { id: 'uiux-leaf', label: 'UI/UX Design', type: 'leaf', details: defaultDetails('UI/UX', 'art') },
              { id: 'fashion-design-leaf', label: 'Fashion Design', type: 'leaf', details: defaultDetails('Fashion', 'art') },
              { id: 'animation-vfx-leaf', label: 'Animation & VFX', type: 'leaf', details: defaultDetails('VFX', 'art') }
            ]
          },
          {
            id: 'performing-arts-branch',
            label: 'Performing Arts',
            type: 'branch',
            children: [
              { id: 'actor-leaf', label: 'Actor', type: 'leaf', details: defaultDetails('Acting', 'art') },
              { id: 'music-prod-leaf', label: 'Music Producer', type: 'leaf', details: defaultDetails('Music', 'art') },
              { id: 'dance-leaf', label: 'Choreographer', type: 'leaf', details: defaultDetails('Dance', 'art') }
            ]
          },
          {
            id: 'media-digital-online',
            label: 'Media & Online Careers',
            type: 'branch',
            children: [
              { id: 'youtuber-leaf', label: 'Content Creator', type: 'leaf', details: defaultDetails('YouTube', 'art') },
              { id: 'podcaster-leaf', label: 'Podcaster', type: 'leaf', details: defaultDetails('Podcasting', 'logic') }
            ]
          }
        ]
      },
      {
        id: 'biz-soc-root',
        label: 'Business, Law & Society',
        type: 'branch',
        children: [
          {
            id: 'biz-trade-root',
            label: 'Business & Entrepreneurship',
            type: 'branch',
            children: [
              { id: 'startup-founder-leaf', label: 'Startup Founder', type: 'leaf', details: defaultDetails('Entrepreneurship', 'logic') },
              { id: 'product-mgr-leaf', label: 'Product Manager', type: 'leaf', details: defaultDetails('Product Mgmt', 'logic') }
            ]
          },
          {
            id: 'govt-law-root',
            label: 'Government & Law',
            type: 'branch',
            children: [
              { id: 'ias-leaf', label: 'IAS Officer', type: 'leaf', details: defaultDetails('Civil Services', 'logic') },
              { id: 'lawyer-leaf', label: 'Corporate Lawyer', type: 'leaf', details: defaultDetails('Law', 'logic') }
            ]
          },
          {
            id: 'finance-econ-root',
            label: 'Finance & Economics',
            type: 'branch',
            children: [
              { id: 'ca-leaf', label: 'Chartered Accountant', type: 'leaf', details: defaultDetails('Accountancy', 'logic') },
              { id: 'invest-bank-leaf', label: 'Investment Banker', type: 'leaf', details: defaultDetails('Investment Banking', 'logic') }
            ]
          }
        ]
      },
      {
        id: 'industry-util-root',
        label: 'Industry & Utilities',
        type: 'branch',
        children: [
          {
            id: 'agri-rural-root',
            label: 'Agriculture & Rural',
            type: 'branch',
            children: [
              { id: 'precision-agri-leaf', label: 'Precision Agriculture', type: 'leaf', details: defaultDetails('Agri-Tech', 'logic') },
              { id: 'organic-farmer-leaf', label: 'Organic Farmer', type: 'leaf', details: defaultDetails('Sustainable Farming', 'logic') }
            ]
          },
          {
            id: 'hospitality-tourism-root',
            label: 'Hospitality & Tourism',
            type: 'branch',
            children: [
              { id: 'chef-leaf', label: 'Professional Chef', type: 'leaf', details: defaultDetails('Culinary Arts', 'art') },
              { id: 'cabin-crew-leaf', label: 'Cabin Crew', type: 'leaf', details: defaultDetails('Aviation Service', 'speed') }
            ]
          },
          {
            id: 'transport-logistics-root',
            label: 'Transportation & Logistics',
            type: 'branch',
            children: [
              { id: 'pilot-leaf', label: 'Commercial Pilot', type: 'leaf', details: defaultDetails('Aviation', 'speed') },
              { id: 'logistics-mgr-leaf', label: 'Logistics Manager', type: 'leaf', details: defaultDetails('Supply Chain', 'logic') }
            ]
          },
          {
            id: 'env-sustain-root',
            label: 'Environment & Sustainability',
            type: 'branch',
            children: [
              { id: 'env-scientist-leaf', label: 'Environmental Scientist', type: 'leaf', details: defaultDetails('Sustainability', 'logic') },
              { id: 'renewable-eng-leaf', label: 'Renewable Energy Eng', type: 'leaf', details: defaultDetails('Clean Tech', 'code') }
            ]
          }
        ]
      }
    ]
  }
];
