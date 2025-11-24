
import type { Project, Skill, Experience, Certification } from './types';

export const placeholderProjects: Project[] = [
  {
    id: '3',
    title: 'Automated Fault Detection and Analysis: Semantic Segmentation of High Voltage Power Line Insulators',
    description: 'Achieved state-of-the-art Dice Score of 0.91, 99.7% accuracy, and Jaccard Index of 0.97 utilizing PyTorch and Grad-CAM analysis.',
    imageUrl: '/images/powerline.png',
    imageHint: 'power lines',
    link: 'https://github.com/merazAfridi/Semantic-Segmentation-of-High-Voltage-Power-Line-Insulator-Images',
    github: 'https://github.com/merazAfridi/Semantic-Segmentation-of-High-Voltage-Power-Line-Insulator-Images',
    tags: ['Python', 'PyTorch', 'MLFlow'],
  },
  {
    id: '1',
    title: 'Advanced Machine Learning for Predicting EUR/USD Exchange Rates',
    description: 'Collected and preprocessed 45 years of data, applied multiple regression algorithms, and achieved an R² value of 0.9778.',
    imageUrl: '/images/euro_usd.png',
    imageHint: 'forex chart',
    link: 'https://github.com/merazAfridi/Euro-USD-Exchange-Rate-Prediction',
    github: 'https://github.com/merazAfridi/Euro-USD-Exchange-Rate-Prediction',
    tags: ['Python', 'TensorFlow', 'Keras'],
  },
  {
    id: '2',
    title: 'PneumoNet: CNN for Pediatric Pneumonia Classification',
    description: 'Achieved 91.5% accuracy, 92.7% precision, and an AUC of 96.3% by optimizing multiple CNN architectures.',
    imageUrl: '/images/pneumonet_final.png',
    imageHint: 'medical scan',
    link: 'https://github.com/merazAfridi/Applying-Multiple-CNNs_Pediatric-Pneumonia-Classification',
    github: 'https://github.com/merazAfridi/Applying-Multiple-CNNs_Pediatric-Pneumonia-Classification',
    tags: ['Python', 'TensorFlow', 'Keras'],
  },
  {
    id: '4',
    title: 'NeoGPT: Local Document Knowledge Graph and Query System',
    description: 'Developed a system to generate knowledge graphs from unstructured documents using local LLMs for secure and efficient querying.',
    imageUrl: '/images/neo4j.png',
    imageHint: 'knowledge graph',
    link: 'https://github.com/merazAfridi/NeoGPT-Local-Document-Knowledge-Graph-and-Query-System',
    github: 'https://github.com/merazAfridi/NeoGPT-Local-Document-Knowledge-Graph-and-Query-System',
    tags: ['Python', 'Neo4j', 'Ollama'],
  },
  {
    id: '6',
    title: 'High-Resolution Satellite Image Segmentation for Slum Detection in Dhaka',
    description: 'Used deep learning models to identify slum areas in satellite images, achieving 87.7% pixel accuracy and visualizing results with masks and heatmaps.',
    imageUrl: '/images/slum.png',
imageHint: 'satellite image',
    link: 'https://github.com/merazAfridi/Slum-vs-Non-Slum-Seg',
    github: 'https://github.com/merazAfridi/Slum-vs-Non-Slum-Seg',
    tags: ['Python', 'Deep Learning', 'PyTorch'],
  },
  {
    id: '5',
    title: 'ResumeReviewr: AI Resume Analyzer',
    description: 'An evaluation web app that gives instant resume feedback, finds skill gaps, and helps recruiters rank candidates by job description.',
    imageUrl: '/images/resume.jpg',
    imageHint: 'resume analysis',
    link: 'https://github.com/merazAfridi/ResumeReviewrAi',
    github: 'https://github.com/merazAfridi/ResumeReviewrAi',
    tags: ['Next.js', 'React', 'Gemini API'],
  }
];

export const placeholderSkills: Skill[] = [
    { id: 's1', name: 'Python', proficiency: 95, category: 'Programming Languages' },
    { id: 's2', name: 'Java', proficiency: 85, category: 'Programming Languages' },
    { id: 's3', name: 'C', proficiency: 80, category: 'Programming Languages' },
    { id: 's4', name: 'C++', proficiency: 80, category: 'Programming Languages' },
    { id: 's5', name: 'JavaScript', proficiency: 90, category: 'Programming Languages' },
    { id: 's6', name: 'PHP', proficiency: 70, category: 'Programming Languages' },
    { id: 's7', name: 'HTML', proficiency: 98, category: 'Programming Languages' },
    { id: 's8', name: 'SQL', proficiency: 88, category: 'Programming Languages' },

    { id: 's9', name: 'TensorFlow', proficiency: 92, category: 'AI, ML, DL, NLP & CV' },
    { id: 's10', name: 'Keras', proficiency: 90, category: 'AI, ML, DL, NLP & CV' },
    { id: 's11', name: 'PyTorch', proficiency: 92, category: 'AI, ML, DL, NLP & CV' },
    { id: 's12', name: 'Scikit-learn', proficiency: 95, category: 'AI, ML, DL, NLP & CV' },
    { id: 's13', name: 'MLflow', proficiency: 80, category: 'AI, ML, DL, NLP & CV' },
    { id: 's14', name: 'Ollama', proficiency: 85, category: 'AI, ML, DL, NLP & CV' },
    { id: 's15', name: 'HuggingFace', proficiency: 88, category: 'AI, ML, DL, NLP & CV' },
    { id: 's16', name: 'OpenCV', proficiency: 90, category: 'AI, ML, DL, NLP & CV' },

    { id: 's17', name: 'NumPy', proficiency: 95, category: 'Frameworks & Libraries' },
    { id: 's18', name: 'Pandas', proficiency: 95, category: 'Frameworks & Libraries' },
    { id: 's19', name: 'Matplotlib', proficiency: 90, category: 'Frameworks & Libraries' },
    { id: 's20', name: 'Seaborn', proficiency: 90, category: 'Frameworks & Libraries' },
    { id: 's21', name: 'SciPy', proficiency: 85, category: 'Frameworks & Libraries' },
    { id: 's22', name: 'Flask', proficiency: 80, category: 'Frameworks & Libraries' },
    { id: 's23', name: 'Streamlit', proficiency: 85, category: 'Frameworks & Libraries' },
    { id: 's24', name: 'React', proficiency: 90, category: 'Frameworks & Libraries' },
    { id: 's25', name: 'LangChain', proficiency: 88, category: 'Frameworks & Libraries' },

    { id: 's26', name: 'MySQL', proficiency: 85, category: 'Databases & Cloud' },
    { id: 's27', name: 'MongoDB', proficiency: 80, category: 'Databases & Cloud' },
    { id: 's28', name: 'Firebase', proficiency: 85, category: 'Databases & Cloud' },
    { id: 's29', name: 'Neo4j', proficiency: 80, category: 'Databases & Cloud'},
    { id: 's30', name: 'AWS', proficiency: 80, category: 'Databases & Cloud' },
    { id: 's31', name: 'Google Cloud', proficiency: 80, category: 'Databases & Cloud' },
    { id: 's32', name: 'Docker', proficiency: 82, category: 'Databases & Cloud' },
    { id: 's33', name: 'Vercel', proficiency: 90, category: 'Databases & Cloud' },
    { id: 's34', name: 'Power BI', proficiency: 80, category: 'Databases & Cloud' },
    
    { id: 's35', name: 'Problem Solving', proficiency: 95, category: 'Soft Skills' },
    { id: 's36', name: 'Leadership', proficiency: 90, category: 'Soft Skills' },
    { id: 's37', name: 'Communication', proficiency: 95, category: 'Soft Skills' },
    { id: 's38', name: 'Event Management', proficiency: 90, category: 'Soft Skills' },
    { id: 's39', name: 'Graphics Design', proficiency: 85, category: 'Soft Skills' },
    { id: 's40', name: 'Git', proficiency: 95, category: 'Databases & Cloud' },
];

export const placeholderEducation: Experience[] = [
    {
      id: 'e1',
      title: 'B.Sc. in Computer Science and Engineering',
      company: 'North South University',
      period: '2019 – 2024',
      grade: 'CGPA: 3.57/4.00',
      description: [
          'Honored with Cum Laude distinction for excellent academic performance.',
          'Coursework: Computer Engineering Fundamentals, Data Structures and Algorithms, Computational Theory, Artificial Intelligence, Machine Learning, Convolutional Neural Network, Object-Oriented Programming'
        ]
    },
    {
      id: 'e2',
      title: 'Higher Secondary Certificate',
      company: 'Bangladesh Air Force Shaheen College, Dhaka',
      period: '2017 – 2018',
      grade: 'GPA: 4.75/5.00',
      description: []
    }
];

export const placeholderExperiences: Experience[] = [
    {
      id: '1',
      title: 'Executive – Content Management',
      company: '10 Minute School',
      period: 'Jun \'25 – Present',
      description: [
        'Automate and optimize CMS workflows for scheduling, listing, and updating frontend course content.',
        'Collaborate with cross functional teams to test new features and improve CMS, CRM, and dashboards.',
        'Manage large scale content datasets across CMS360, NAS, and Amazon S3 to ensure smooth content delivery.'
      ]
    },
    {
      id: '2',
      title: 'AI Research Intern',
      company: 'mPower Social Enterprises Ltd.',
      period: 'Jan \'25 – Jun \'25',
      description: [
        'Developing and implementing an AI integrated Knowledge Management System to improve knowledge generation and retrieval from unstructured knowledge, while conducting stakeholder interviews, proposing a KMS framework, and integrating GenAI/LLM tools.',
        'Collecting and analyzing data, preparing project proposals, and collaborating with cross functional teams to ensure seamless AI solution integration across multiple AI/LLM projects.'
      ]
    }
  ];

export const placeholderExtracurricular: Experience[] = [
    {
      id: 'ec1',
      title: 'Program Moderator & Technical Incharge',
      company: 'North South University Shangskritik Shangathan',
      period: '2022 – 2024',
      description: []
    },
    {
      id: 'ec2',
      title: 'Core Volunteer',
      company: 'IEEE NSU Student Branch - INSB',
      period: '2021 – 2023',
      description: []
    },
    {
      id: 'ec3',
      title: 'Assistant General Secretary',
      company: 'B.A.F Shaheen College Dhaka Science Club',
      period: '2017 – 2018',
      description: []
    },
    {
      id: 'ec4',
      title: 'Campus Ambassador & Team Leader',
      company: 'SCARS - A non profit organization',
      period: '2017 – 2018',
      description: []
    }
];

export const placeholderCertifications: Certification[] = [
  {
    id: 'cert1',
    title: 'Improving Deep Neural Networks: Hyperparameter Tuning, Regularization and Optimization',
    issuer: 'DeepLearning.AI',
    issuerLogoUrl: '/icons/DeepLearning_ai_main.png',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/W5FG257Q158S',
    skills: ['Deep Learning', 'Convolutional Neural Networks (CNN)', 'Neural Networks'],
    date: 'Feb 2025'
  },
  {
    id: 'cert2',
    title: 'Introduction to Generative AI',
    issuer: 'Coursera',
    issuerLogoUrl: '/icons/Coursera.png',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/G51FC8WYMAH3',
    skills: ['GenAI', 'Artificial Intelligence (AI)'],
    date: ''
  },
  {
    id: 'cert3',
    title: 'CSS, Bootstrap, JavaScript And PHP Stack Complete Course',
    issuer: 'Udemy',
    issuerLogoUrl: 'https://cdn.worldvectorlogo.com/logos/udemy-3.svg',
    credentialUrl: 'https://www.udemy.com/certificate/UC-dfe1fd6e-97d6-40a0-9ee4-884df1cd10fe/',
    skills: ['Front-End Development', 'Full-Stack Development', 'Software Development', 'CSS', 'Bootstrap', 'JavaScript', 'PHP'],
    date: ''
  },
  {
    id: 'cert4',
    title: 'Computer Vision',
    issuer: 'Kaggle',
    issuerLogoUrl: '/icons/keggle.png',
    credentialUrl: 'https://www.kaggle.com/learn/certification/merazafridi/computer-vision',
    skills: ['Computer Vision', 'Convolutional Neural Networks (CNN)'],
    date: ''
  },
  {
    id: 'cert5',
    title: 'Creative Problem Solving & Decision Making',
    issuer: 'Udemy',
    issuerLogoUrl: 'https://cdn.worldvectorlogo.com/logos/udemy-3.svg',
    credentialUrl: 'https://www.udemy.com/certificate/UC-f3de98d2-faec-4a00-a616-71e3cae31243/',
    skills: ['Problem-Solving Tools & Frameworks'],
    date: ''
  },
  {
    id: 'cert6',
    title: 'Data Visualization with Python',
    issuer: 'IBM',
    issuerLogoUrl: 'https://www.vectorlogo.zone/logos/ibm/ibm-icon.svg',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/KHAO565XHHO5',
    skills: ['Data Analysis'],
    date: ''
  },
  {
    id: 'cert7',
    title: 'Git, GitHub & Markdown Course: Learn Git, GitHub & MD',
    issuer: 'Udemy',
    issuerLogoUrl: 'https://cdn.worldvectorlogo.com/logos/udemy-3.svg',
    credentialUrl: 'https://www.udemy.com/certificate/UC-236652a1-9217-48ee-be50-0025363cee86/',
    skills: ['Git', 'GitHub'],
    date: ''
  },
  {
    id: 'cert8',
    title: 'Neural Networks and Deep Learning',
    issuer: 'DeepLearning.AI',
    issuerLogoUrl: '/icons/DeepLearning_ai_main.png',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/FXA78IEZX0AS',
    skills: ['Neural Networks', 'Convolutional Neural Networks (CNN)', 'Deep Learning'],
    date: ''
  },
  {
    id: 'cert9',
    title: 'React.JS Course: The Complete Course for Beginners',
    issuer: 'Udemy',
    issuerLogoUrl: 'https://cdn.worldvectorlogo.com/logos/udemy-3.svg',
    credentialUrl: 'https://www.udemy.com/certificate/UC-36097439-8ead-4348-b101-195c12e0bdeb/',
    skills: ['React.js', 'React Hooks'],
    date: ''
  },
  {
    id: 'cert10',
    title: 'Wordpress Security',
    issuer: 'Udemy',
    issuerLogoUrl: 'https://cdn.worldvectorlogo.com/logos/udemy-3.svg',
    credentialUrl: 'https://www.udemy.com/certificate/UC-24744ad3-44f9-449f-b26a-57c9e3ab15ab/',
    skills: ['Firewall and Security Plugins', 'Security Best Practices and Compliance'],
    date: ''
  }
];

    

    



    



