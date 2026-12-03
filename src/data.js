// Edit this file to personalize the site. Draft projects remain hidden until published.
import portrait from './738511544_1512788836980141_6954445745123573325_n-removebg-preview.png'
import melsLanding from './mels-landing.jpg'
import projEarthquake from './proj-earthquake.jpg'
import projUndas from './proj-undas.jpg'
import projAgro from './proj-agro.jpg'
import projWaterleak from './proj-waterleak.png'
import projRiverranch from './proj-riverranch.png'
import melsAppLogin from './849193688_1663489988562389_4433579383870432495_n.jpg'
import projEvent from './proj-event.png'
import moteApp from './849193688_3218257408360051_7830370643489432698_n.jpg'

export const portfolio = {
  name: 'Mac Lovell Keith D. Ates',
  portrait,
  role: 'Full Stack Developer & DevOps',
  tagline: 'I turn complex ideas into thoughtful, useful software, from interface to deployment.',
  location: 'Building for the web and beyond',
  bio: 'I am a full stack developer who also handles the DevOps side: interfaces, APIs, databases, and the pipelines that ship them. My work spans independent experiments and software made for real teams and communities.',
  focus: 'Full stack development and dependable deployments.',
  availability: 'Open to thoughtful collaborations',
  email: 'dumasmackie@gmail.com', // e.g. hello@example.com
  formEndpoint: '', // Optional: your Formspree or Web3Forms-compatible endpoint
  githubUsername: 'logicMac',
  socials: {
    linkedin: 'https://www.linkedin.com/in/mac-lovell-keith-ates-ba2573321/',
    facebook: '',
  },
  stack: {
    Frontend: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS'],
    Backend: ['PHP', 'Node.js', 'Express.js', 'REST API', 'JWT', 'MySQL', 'MongoDB'],
    Mobile: ['Flutter', 'Dart'],
    DevOps: ['Docker', 'GitHub Actions'],
    Tools: ['Git', 'Postman', 'Claude', 'Vite', 'Figma', 'VS Code'],
  },
  experience: [
    {
      id: 'codecollective',
      period: 'June 2026 - Present',
      organization: 'CodeCollective',
      role: 'Full Stack Developer & DevOps',
      description: 'I lead development of a learning management system web platform across development and developer operations. Alongside the web platform, I built two mobile applications, containerized the application, and automated the workflows used to build and deliver changes.',
      highlights: [
        'Develop features for the learning management system web platform and guide its technical implementation.',
        'Worked on the Tupi Supreme activated carbon company website (tupisupreme.com).',
        'Developed two mobile applications for the platform.',
        'Containerize the application for a more consistent development and deployment process.',
        'Automate development workflows to reduce manual steps in delivery.',
      ],
    },
    {
      id: 'commissioned',
      period: 'Project-based',
      organization: 'Independent client work',
      role: 'Full Stack Developer',
      description: 'I build commissioned software for schools and local organizations, taking projects from interface and application logic through to deployment. The work includes a seismic monitoring system, cemetery mapping, an agro nursery platform, and the MOTE attendance and event evaluation system with its mobile scanner app.',
      highlights: [],
      projectsLink: true,
    },
  ],
  personalProjects: [
    {
      id: 'mels',
      title: 'MELS',
      client: 'Matutum View Baptist Academy',
      capstone: true,
      description: 'My capstone project: an enrollment and learning management system for Matutum View Baptist Academy, with a web platform and a companion Android app.',
      stack: ['PHP', 'MySQL', 'Tailwind CSS', 'Flutter', 'Dart'],
      caseStudy: 'MELS brings enrollment and learning management together for Matutum View Baptist Academy. The project includes a PHP and MySQL web application styled with Tailwind CSS, alongside a Flutter and Dart Android companion app.',
      image: melsLanding,
      liveUrl: 'https://matutumlms.com',
      featured: true,
      githubUrl: '',
    },
    { id: 'personal-1', draft: true, title: 'Your first project', description: '', stack: [], liveUrl: '', githubUrl: '', image: '' },
    { id: 'personal-2', draft: true, title: 'Your second project', description: '', stack: [], liveUrl: '', githubUrl: '', image: '' },
    { id: 'personal-3', draft: true, title: 'Your third project', description: '', stack: [], liveUrl: '', githubUrl: '', image: '' },
  ],
  clientProjects: [
    {
      id: 'seismic',
      title: 'Earthquake Detection & Seismic Monitoring',
      client: 'Notre Dame - Siena College of Polomolok',
      description: 'Real-time seismic monitoring dashboard for the ND-SCPM campus, fed by an ESP32 + MPU6050 sensor node with SMS alerting.',
      stack: ['PHP', 'MySQL', 'JavaScript', 'ESP32', 'Arduino'],
      image: projEarthquake,
      liveUrl: 'https://earthquake.matutumlms.com',
    },
    {
      id: 'cemetery',
      title: 'Matinao Memorial Cemetery System',
      client: 'Matinao Memorial Cemetery',
      description: 'GPS-enabled cemetery mapping and records system with a visitor portal, plot reservations, and an admin panel.',
      stack: ['PHP', 'MySQL', 'JavaScript'],
      image: projUndas,
      liveUrl: 'https://undas.matutumlms.com',
    },
    {
      id: 'agro',
      title: 'ANFPSQTS — Agro Nursery Farm System',
      client: 'Municipality of Polomolok',
      description: 'Sales and quality tracking for the municipal agro nursery: inventory, batch grading, traceability, and ready-date forecasts.',
      stack: ['PHP', 'MySQL', 'Tailwind CSS'],
      image: projAgro,
      liveUrl: 'https://agro.matutumlms.com',
    },
    {
      id: 'waterleak',
      title: 'LeakGuard — Water Leak Detection & Alert System',
      client: 'Schola de San Jose, Polomolok',
      description: 'A monitoring system for detecting and tracking water leaks, with alerts and an admin dashboard.',
      stack: ['React', 'PHP', 'MySQL'],
      image: projWaterleak,
      liveUrl: 'https://waterleak.matutumlms.com/login',
    },
    {
      id: 'riverranch',
      title: 'River Ranch — Cottage Booking System',
      client: 'River Ranch',
      description: 'A booking platform for a cottage resort: date availability checks, pricing, guest accounts, and reservations.',
      stack: ['React', 'MySQL', 'Tailwind CSS', 'JavaScript'],
      image: projRiverranch,
      liveUrl: 'https://riverranch.gt.tc/',
    },
    {
      id: 'events',
      title: 'MOTE — Attendance & Event Evaluation',
      client: 'Notre Dame - Siena College of Polomolok',
      description: 'A unified platform for event management, QR-based attendance tracking, and real-time monitoring for ND-SCP events and activities.',
      stack: ['PHP', 'Tailwind CSS'],
      image: projEvent,
      liveUrl: 'https://event.matutumlms.com/web/',
    },
  ],
  mobileProjects: [
    {
      id: 'mels-android',
      title: 'MELS Companion App',
      client: 'Matutum View Baptist Academy',
      capstone: true,
      description: 'The Android companion to MELS, giving students and staff mobile access to the platform.',
      stack: ['Flutter', 'Dart'],
      image: melsAppLogin,
      liveUrl: '',
      downloadUrl: 'https://www.mediafire.com/file/6siskxqn85m68z2/app-release.apk/file',
    },
    {
      id: 'mote',
      title: 'Mote',
      client: 'Notre Dame - Siena College of Polomolok',
      description: 'An event attendance scanner for students and staff. It verifies check-ins with geolocation — detecting whether an attendee is inside the event radius — and generates AI-powered insights, anomaly detection, and reports.',
      stack: ['Flutter', 'Dart'],
      image: moteApp,
      liveUrl: '',
      downloadUrl: '', // Paste the APK link here; downloadPending shows a dimmed button until then
      downloadPending: true,
    },
    { id: 'mobile-2', draft: true, title: 'CodeCollective app two', client: 'CodeCollective', description: '', stack: ['Flutter', 'Dart'], image: '', liveUrl: '' },
  ],
  achievements: [
    {
      id: 'capstone',
      title: 'Capstone Project Excellence',
      organization: 'Matutum View Baptist Academy',
      year: '2025',
      description: 'Successfully delivered a comprehensive enrollment and learning management system with a mobile companion app.',
    },
    {
      id: 'codecollective-role',
      title: 'Full Stack Developer & DevOps',
      organization: 'CodeCollective',
      year: '2026',
      description: 'Full stack developer role covering web development, containerization, CI/CD automation, and mobile app development.',
    },
    {
      id: 'client-work',
      title: 'Commissioned Software Delivery',
      organization: 'Multiple Clients',
      year: '2024 - Present',
      description: 'Built and deployed production systems for schools, municipalities, and organizations across the region.',
    },
  ],
  testimonials: [
    {
      id: 'testimonial-1',
      quote: 'Keith delivered our enrollment and learning management system end-to-end, including a mobile app for our staff and students. He handled everything from development to deployment — the system is reliable and still in daily use.',
      name: 'School Administrator',
      role: 'Matutum View Baptist Academy',
    },
    {
      id: 'testimonial-2',
      quote: 'He built our campus monitoring and attendance systems and supported them after launch. Responsive, capable, and delivered exactly what we asked for.',
      name: 'Client Representative',
      role: 'Notre Dame - Siena College of Polomolok',
    },
    {
      id: 'testimonial-3',
      quote: 'As our lead developer he went beyond coding — he containerized our app, automated our workflows, and shipped two mobile apps.',
      name: 'Supervisor',
      role: 'CodeCollective',
    },
  ],
}

export const isConfigured = (value) => Boolean(value && !value.startsWith('['))
