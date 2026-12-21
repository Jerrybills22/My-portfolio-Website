// Single source of truth for profile details and content rendered across the pages.
window.PORTFOLIO_DATA = {
  // Personal details and the homepage introduction.
  profile: {
    name: 'Jerry Ayie Ayayee',
    brand: 'Jerry Ayayee',
    title: 'IT Infrastructure, Cloud & Web Engineer',
    location: 'Takoradi, Ghana',
    email: 'jerryayayee@gmail.com',
    phone: '+233 53 491 9498',
    phoneHref: 'tel:+233534919498',
    whatsappUrl: 'https://wa.me/233534919498',
    githubUrl: 'https://github.com/jerrybills22',
    lead: 'I keep networks, computers and cloud systems running, and I build the websites that go with them. Based in Takoradi, Ghana.',
    roles: [
      'IT Infrastructure & Web Engineer',
      'cloud learner on AWS',
      'network and IT support specialist'
    ]
  },

  // Replace these URLs with './img/about.jpg', etc. if you download them locally
  images: {
    about: {
      url: 'assets/images/about.jpg',
      alt: 'Modern IT and web engineering desk workspace with laptop'
    },
    skills: {
      url: 'assets/images/skills.jpg',
      alt: 'Illuminated enterprise server racks and network cabling'
    },
    experience: {
      url: 'assets/images/experience.jpg',
      alt: 'Cargo shipping port terminal and cranes'
    },
    projects: {
      url: 'assets/images/projects.jpg',
      alt: 'Source code displayed on a dark monitor'
    },
    notes: {
      url: 'assets/images/notes.jpg',
      alt: 'Notebook, pen, and laptop on a study desk'
    },
    contact: {
      url: 'assets/images/contact.jpg',
      alt: 'Clean modern office workspace'
    }
  },

  // Personal details shown on the About page and CV.
  languages: ['English', 'Ewe', 'Fante', 'Twi'],

  // Personal interests shown on the About page and CV.
  hobbies: [
    'Reading', 'Video Games', 'Football', 'Basketball', 'Exercise',
    'Walking', 'Anime & Donghua', 'Music', 'Travelling'
  ],

  // Skill groups used by the Skills page and CV.
  skills: [
    {
      title: 'Cloud',
      icon: 'cloud',
      image: 'assets/images/skill-cloud.jpg',
      imageAlt: 'Earth at night representing cloud infrastructure and global networks',
      summary: 'AWS EC2, VPC, IAM, S3, Systems Manager. AWS Cloud Administrator certification in progress.',
      items: ['AWS EC2', 'Amazon VPC', 'AWS IAM', 'Amazon S3', 'AWS Systems Manager', 'Cloud Administration']
    },
    {
      title: 'Networking',
      icon: 'network',
      image: 'assets/images/skill-networking.jpg',
      imageAlt: 'Illuminated network and server equipment',
      summary: 'RJ45 termination (T568B), UTP Cat 6e, switches, wireless access points, troubleshooting, Cisco Packet Tracer, CCNA training.',
      items: ['RJ45 Termination (T568B)', 'UTP Cat 6e Cabling', 'Switches & Patch Panels', 'Wireless Access Points', 'Cisco Packet Tracer', 'CCNA Training', 'Ping & Link Diagnostics']
    },
    {
      title: 'Systems',
      icon: 'server',
      image: 'assets/images/skill-systems.jpg',
      imageAlt: 'Close-up of a computer circuit board',
      summary: 'Windows and Ubuntu installation, domain join, user accounts, scheduled backups, hardware repair.',
      items: ['Windows OS Deployment', 'Ubuntu Linux', 'Active Directory Domain Join', 'User Account Management', 'Scheduled Backups', 'PC & Printer Hardware Repair']
    },
    {
      title: 'Web and Tools',
      icon: 'code-2',
      image: 'assets/images/skill-web.jpg',
      imageAlt: 'Laptop displaying a web development workspace',
      summary: 'HTML, CSS, JavaScript, advanced Excel automation, Word, PowerPoint, iVMS-4200 CCTV software.',
      items: ['HTML5 & CSS3', 'JavaScript (ES6+)', 'React & Tailwind CSS', 'Advanced Excel Automation', 'Microsoft Word & PowerPoint', 'iVMS-4200 CCTV Software']
    }
  ],

  // Work and education entries used by the Experience page and CV.
  timeline: [
    {
      kind: 'experience',
      title: 'National Service, IT at the Dry Bulk Terminal',
      org: 'Ghana Ports and Harbour Authority',
      period: 'Dec 2025 to Oct 2026',
      location: 'Port of Takoradi, Ghana',
      description: 'Automated the final vessel report in Excel for the Terminal Manager, supported department hardware (~20 PCs and 10 printers per department) and networks, configured wireless access points on conveyor belts as a backup link to the ship loaders, and monitored CCTV via iVMS-4200.'
    },
    {
      kind: 'experience',
      title: 'Intern, Customs Division',
      org: 'Ghana Revenue Authority',
      period: 'Nov 2024',
      location: 'Sekondi-Takoradi Collection',
      description: 'Filed and archived documents to the server, troubleshot computers, and worked with document scanning alongside the Integrated Customs Management System (ICUMS).'
    },
    {
      kind: 'experience',
      title: 'Front-End Development Intern',
      org: 'AmaliTech Ghana',
      period: 'Apr 2024',
      location: 'Takoradi, Ghana',
      description: 'Built responsive front-end websites and created an initial personal portfolio site using modern web standards.'
    },
    {
      kind: 'education',
      title: 'Bachelor of Information Technology',
      org: 'Ghana Communication Technology University',
      period: '2021 to 2025',
      location: 'Ghana',
      description: 'Completed BSc. Information Technology. Also trained with IMPRO TECH in Cybersecurity, Networking (CCNA), System Administration, and Cloud Engineering.'
    },
    {
      kind: 'education',
      title: 'WASSCE, General Arts',
      org: 'St. Joseph Senior High School',
      period: '2017 to 2020',
      location: 'Ghana',
      description: 'Built strong analytical, writing, and communication foundations.'
    }
  ],

  // Project cards and filter categories used by Projects and the CV.
  projects: [
    {
      id: 'vessel-report',
      title: 'Vessel Report Automation',
      category: 'automation',
      categoryLabel: 'Automation',
      image: 'assets/images/project-vessel-report.jpg',
      imageAlt: 'Financial figures being reviewed on a document',
      summary: 'An Excel workbook that produces the final report for any vessel at the Dry Bulk Terminal, replacing a slow manual process for the Terminal Manager.',
      tags: ['Advanced Excel', 'Workflow Automation', 'GPHA Dry Bulk Terminal'],
      impact: 'Eliminated repetitive manual calculations and standardized final vessel sign-off reports.'
    },
    {
      id: 'conveyor-wireless',
      title: 'Conveyor Belt Wireless Backup',
      category: 'network',
      categoryLabel: 'Networking',
      image: 'assets/images/project-conveyor-wireless.jpg',
      imageAlt: 'Rows of network and server equipment',
      summary: 'Checked and configured wireless access points that give the control room remote access to ship loaders if the primary fibre link fails.',
      tags: ['Wireless Access Points', 'Failover Redundancy', 'Industrial Networking'],
      impact: 'Provided reliable secondary connectivity between the control room and ship loaders.'
    },
    {
      id: 'department-cabling',
      title: 'Department Network Cabling',
      category: 'network',
      categoryLabel: 'Networking',
      image: 'assets/images/project-department-cabling.jpg',
      imageAlt: 'Detailed computer hardware and circuit components',
      summary: 'Built UTP Cat 6e cables to the T568B standard and connected department PCs to the main switch, verified end-to-end with ping tests.',
      tags: ['Cat 6e', 'RJ45 T568B', 'Switches', 'Ping Diagnostics'],
      impact: 'Restored and expanded structured wired connectivity across office workstations.'
    },
    {
      id: 'aws-labs',
      title: 'AWS Hands-On Labs',
      category: 'cloud',
      categoryLabel: 'Cloud',
      image: 'assets/images/project-aws-labs.jpg',
      imageAlt: 'Earth at night seen from space',
      summary: 'Practical work with EC2, VPC, IAM, S3, and Systems Manager while studying for the AWS Cloud Administrator certification.',
      tags: ['AWS EC2', 'VPC', 'IAM', 'S3', 'Systems Manager'],
      impact: 'Building production-aligned cloud administration skills through repeatable lab architectures.'
    },
    {
      id: 'websites-portfolio',
      title: 'Websites and Portfolio',
      category: 'web',
      categoryLabel: 'Web',
      image: 'assets/images/project-websites-portfolio.jpg',
      imageAlt: 'Laptop with a web development workspace on screen',
      summary: 'Front-end sites built during my AmaliTech Ghana internship and this modernized multi-page portfolio featuring an interactive terminal and a printable PDF CV.',
      tags: ['HTML/CSS/JS', 'Tailwind CSS', 'Responsive UI'],
      impact: 'Fast, accessible web interfaces designed for both desktop and mobile visitors.'
    },
    {
      id: 'phishshield',
      title: 'PhishShield — Phishing URL Detector',
      category: 'cybersecurity',
      categoryLabel: 'Cybersecurity',
      image: 'assets/images/project-phishshield.jpg',
      imageAlt: 'Digital security concept with a protected online transaction',
      summary: 'Final-year GCTU project combining Random Forest machine learning (96.3% accuracy on 10,000+ URLs) with real-time heuristic URL inspection.',
      tags: ['Python', 'Machine Learning', 'Heuristics', 'Cybersecurity'],
      impact: 'Assesses suspicious URLs in under 2 seconds with plain-English risk explanations.',
      hasDemo: true
    },
    {
      id: 'school-sba',
      title: 'School SBA (School-Based Assessment) System',
      category: 'automation',
      categoryLabel: 'Automation',
      image: 'assets/images/project-school-sba.jpg',
      imageAlt: 'Classroom prepared for students',
      summary: 'A structured School-Based Assessment system built to record continuous assessment (class tests, assignments, project work) and end-of-term exam scores, automatically calculating totals, grades, class rankings, and student terminal reports.',
      tags: ['SBA Automation', 'Grading Logic', 'Report Cards', 'Education Tech'],
      impact: 'Streamlined end-of-term grading for teachers and eliminated manual score-calculation errors across classes.'
    },
    {
      id: 'school-website',
      title: 'School Website',
      category: 'web',
      categoryLabel: 'Web',
      image: 'assets/images/project-school-website.jpg',
      imageAlt: 'Student studying at a desk',
      summary: 'A responsive, mobile-friendly school website presenting academic programs, admissions details, announcements, staff profiles, and direct contact channels for parents and prospective families.',
      tags: ['HTML5 & CSS3', 'JavaScript', 'Responsive UI', 'Web Development'],
      impact: 'Provided students, parents, and prospective families with a clean, accessible online hub for school information.'
    },
    {
      id: 'accounting-excel',
      title: 'Automated Accounting Department Workbook',
      category: 'automation',
      categoryLabel: 'Automation',
      image: 'assets/images/project-accounting-excel.jpg',
      imageAlt: 'Financial records and figures being reviewed',
      summary: 'A comprehensive Excel accounting workbook designed for school administration—tracking school fees payments, book and stationery records, receipts, outstanding balances, and automated financial summaries.',
      tags: ['Advanced Excel', 'School Fees & Books', 'Accounting Records', 'Formula Automation'],
      impact: 'Centralized fee collection, book sales records, and balance reconciliation into one reliable, auditable workbook.'
    },
    {
      id: 'attendance-excel',
      title: 'Automated Attendance Excel Worksheet',
      category: 'automation',
      categoryLabel: 'Automation',
      image: 'assets/images/project-attendance-excel.jpg',
      imageAlt: 'Handwritten notes on a sheet of paper',
      summary: 'A dynamic Excel attendance worksheet that logs daily attendance, automatically calculates attendance percentages, highlights absenteeism trends with conditional formatting, and builds monthly summary sheets.',
      tags: ['Advanced Excel', 'Attendance Tracking', 'Conditional Formatting', 'Automated Reports'],
      impact: 'Replaced manual paper registers with instant monthly attendance summaries and quick trend visibility.'
    }
  ],

  // Lab notes displayed on the Notes page.
  notes: [
    {
      status: 'Drafting',
      topic: 'AWS Networking',
      title: 'Building a Two-Tier Amazon VPC with Public & Private Subnets',
      summary: 'A practical lab reflection on planning subnet boundaries, tracing routes, and keeping private workloads private.',
      image: 'assets/images/notes.jpg',
      imageAlt: 'Notebook and laptop on a study desk',
      body: [
        'As I work through AWS networking labs, I have found it easier to draw the traffic paths before creating resources. That small step helps me see what should be reachable from the internet and what should stay inside the VPC.',
        'For this two-tier layout, I start with a VPC address range, then set aside separate public and private subnets. The public route table points to an Internet Gateway for resources designed to serve internet traffic. Private application instances do not get a direct inbound route; if they need outbound updates, I plan for a NAT Gateway or the specific VPC endpoints they need.',
        'I also check security groups carefully: allow only the traffic a service needs, and make application access come from the right upstream security group rather than opening management ports to everyone. For private EC2 instances, Systems Manager Session Manager can provide a useful way to connect without exposing SSH, once the instance role and network path are configured.',
        'My quick review is to trace one request at a time: subnet association, route table, security group, and then the instance. I am keeping this as a draft while I practise the setup and verify each path in the console.'
      ]
    },
    {
      status: 'In Queue',
      topic: 'AWS Security',
      title: 'IAM Least-Privilege Roles vs. Long-Lived Access Keys',
      summary: 'Practical lessons from attaching IAM instance profiles to EC2 and managing servers safely with AWS Systems Manager.'
    },
    {
      status: 'In Queue',
      topic: 'Field Networking',
      title: 'Crimping Reliable T568B Cat 6e Cables & Troubleshooting Switch Ports',
      summary: 'Real-world checklist from wiring department workstations and verifying links at the Dry Bulk Terminal.'
    }
  ],

  // Training and certification entries shown on the CV.
  workshops: [
    'AWS Cloud Administrator Certification (In Progress)',
    'IMPRO TECH — Cybersecurity Master Class',
    'IMPRO TECH — Networking (CCNA) Training',
    'IMPRO TECH — System Administration Track',
    'IMPRO TECH — Cloud Engineering Master Class'
  ],

  // Navigation links used to build the shared desktop and mobile menus.
  navItems: [
    { id: 'home', label: 'Home', href: 'index.html', icon: 'home' },
    { id: 'about', label: 'About', href: 'about.html', icon: 'user' },
    { id: 'skills', label: 'Skills', href: 'skills.html', icon: 'cpu' },
    { id: 'experience', label: 'Experience', href: 'experience.html', icon: 'briefcase' },
    { id: 'projects', label: 'Projects', href: 'projects.html', icon: 'folder-git-2' },
    { id: 'notes', label: 'Notes', href: 'notes.html', icon: 'book-open' },
    { id: 'cv', label: 'CV / PDF', href: 'cv.html', icon: 'file-text' },
    { id: 'contact', label: 'Contact', href: 'contact.html', icon: 'mail' }
  ]
};
