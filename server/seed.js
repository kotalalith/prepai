import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const roleSchema = new mongoose.Schema({
  title: String,
  category: String,
  description: String,
  roadmap: [{
    step: Number,
    title: String,
    desc: String
  }],
  questions: {
    beginner: [String],
    intermediate: [String],
    advanced: [String]
  }
});

const JobRole = mongoose.model('JobRole', roleSchema);

const JOB_ROLES_INPUT = [
  {
    domain: 'Software Engineering',
    roles: [
      'Software Developer', 'Frontend Developer', 'Backend Developer', 
      'Full-Stack Developer', 'Mobile App Developer', 'Game Developer',
      'Cloud Engineer', 'DevOps Engineer', 'Cybersecurity Analyst',
      'Network Engineer', 'Database Administrator'
    ]
  },
  {
    domain: 'Data & AI',
    roles: [
      'Machine Learning Engineer', 'Data Scientist', 'Data Analyst', 
      'AI Engineer'
    ]
  },
  {
    domain: 'Design & Product',
    roles: [
      'UI Designer', 'UX Designer', 'Product Designer', 'Product Manager'
    ]
  },
  {
    domain: 'Business & Management',
    roles: [
      'Business Analyst', 'Financial Analyst', 'Operations Manager', 
      'Supply Chain Manager', 'Digital Marketing Specialist', 'SEO Specialist',
      'Content Marketing Manager', 'Sales Manager', 'HR Manager',
      'Customer Success Manager', 'Project Manager'
    ]
  }
];

const ROADMAPS_INPUT = {
  'Software Developer': [
    { step: 1, title: 'Master Programming Basics', desc: 'Learn C++/Java/Python deeply.' },
    { step: 2, title: 'Data Structures & Algorithms', desc: 'Crack the interview basics.' },
    { step: 3, title: 'Project Development', desc: 'Build 2 full-stack applications.' },
    { step: 4, title: 'CS Fundamentals', desc: 'OS, DBMS, Computer Networks.' }
  ],
  'Frontend Developer': [
    { step: 1, title: 'HTML/CSS/JS Mastery', desc: 'Advanced Layouts & ES6+.' },
    { step: 2, title: 'Modern React', desc: 'Hooks, Context, and State Management.' },
    { step: 3, title: 'UI/UX Principles', desc: 'Accessibility and Responsive Design.' },
    { step: 4, title: 'Frontend Tooling', desc: 'Vite, Webpack, Testing with RTL.' }
  ],
  'Backend Developer': [
    { step: 1, title: 'Server-Side Language', desc: 'Node.js, Go, or Java Spring.' },
    { step: 2, title: 'Database Design', desc: 'SQL (PostgreSQL) vs NoSQL (MongoDB).' },
    { step: 3, title: 'System Design', desc: 'Scalability, Caching, Load Balancing.' },
    { step: 4, title: 'Infrastructure', desc: 'Docker, K8s, and Cloud Deployment.' }
  ],
  'Data Scientist': [
    { step: 1, title: 'Python & Math', desc: 'Statistics, Linear Algebra, Calculus.' },
    { step: 2, title: 'Data Manipulation', desc: 'Pandas, NumPy, and Data Visualization.' },
    { step: 3, title: 'Machine Learning', desc: 'Supervised, Unsupervised, and Deep Learning.' },
    { step: 4, title: 'MLOps', desc: 'Model Deployment and Monitoring.' }
  ]
};

// Default Backend Questions (from previous screenshot)
const backendQuestions = {
  beginner: [
    'What is backend development?', 'What is a server?', 'What is a database?',
    'What is an API?', 'What is HTTP?', 'What is HTTPS?',
    'What is request and response?', 'What is JSON?', 'What is authentication?',
    'What is authorization?', 'What is CRUD operation?', 'What is routing?',
    'What is middleware?', 'What is Node.js?', 'What is Express.js?'
  ],
  intermediate: ['How does JWT work?', 'Explain CORS.', 'What is a RESTful API?'],
  advanced: ['Explain Microservices architecture.', 'How does a message queue work?']
};

const prepareData = () => {
  const finalData = [];
  JOB_ROLES_INPUT.forEach(domainGroup => {
    domainGroup.roles.forEach(roleTitle => {
      finalData.push({
        title: roleTitle,
        category: domainGroup.domain,
        description: `Expert-led learning path and interview prep for ${roleTitle} role.`,
        roadmap: ROADMAPS_INPUT[roleTitle] || [
          { step: 1, title: 'Foundations', desc: `Master the core concepts of ${roleTitle}.` },
          { step: 2, title: 'Practical Skills', desc: 'Build real-world projects and tools.' },
          { step: 3, title: 'Interview Readiness', desc: 'Crack technical and behavioral rounds.' }
        ],
        questions: roleTitle === 'Backend Developer' ? backendQuestions : {
          beginner: [`What are the core responsibilities of a ${roleTitle}?`, `Name the top tools used by a ${roleTitle}.`],
          intermediate: [`Explain a complex problem you solved as a ${roleTitle}.`],
          advanced: [`How do you stay updated with latest trends in ${roleTitle}?`]
        }
      });
    });
  });
  return finalData;
};

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');
    
    await JobRole.deleteMany({});
    console.log('Cleared existing roles.');
    
    const data = prepareData();
    await JobRole.insertMany(data);
    console.log(`Successfully seeded ${data.length} roles.`);
    
    mongoose.connection.close();
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedDB();
