// Everything the site says, in one place. index.mjs and styles.css decide how it looks.
export const me = {
  name: 'Avi Varma',
  title: 'Software engineer in 3D simulation, modelling and data science',
  place: 'Calgary, Alberta',
  email: 'HarshvardhanV98@gmail.com',
  phone: '(780) 747-3319',
  linkedin: 'https://www.linkedin.com/in/avivarma/',
  github: 'https://github.com/avias8',
  about: [
    'I trained as a mechanical engineer and work as a software engineer, so I tend to end up where the two meet: simulation, 3D, hardware, and the software that ties them together.',
    'I write enterprise software at CN Rail. On my own time I launched a VR game, Crazy Golf VR, and I’m building VR platforms for therapy and real estate. Lately I’ve been putting machine learning to work on practical problems.',
  ],
};

export const sections = [
  ['work', 'Projects'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['education', 'Education'],
  ['contact', 'Contact'],
];
export const pages = [
  ['/resume/', 'Resume'],
  ['/openaifrontend/', 'Chat'],
  ['/malaria-inference-frontend/', 'Malaria demo'],
];

export const projects = [
  {
    name: 'Crazy Golf VR', img: 'crazy-golf-vr', alt: 'A putter and ball on a mountain hole in Crazy Golf VR',
    text: 'A mini-golf game for Meta headsets, with physics-based play across a set of tricky levels. The hard part was making the ball behave like a real one under Oculus controllers.',
    big: '18,000+', unit: 'installs, rated 4.5 stars', role: 'Lead developer',
    tech: 'Unity, C#, Oculus Integration, XR Interaction Toolkit',
    url: 'https://www.meta.com/experiences/7242557155836637/', cta: 'Play it on Meta',
  },
  {
    name: 'Malaria detection', img: 'malaria-detection', alt: 'Microscope images of red blood cells labelled parasitized',
    text: 'A neural network that spots malaria in images of red blood cells, trained on limited labelled data. It runs behind a web app where students and researchers classify cells themselves.',
    big: '99%', unit: 'accuracy on cell images', role: 'Full-stack developer',
    tech: 'TensorFlow, Keras, React, Flask, Docker',
    url: '/malaria-inference-frontend/', cta: 'Try the demo',
    url2: 'https://github.com/avias8/malaria-inference-frontend/tree/Source', cta2: 'Source',
  },
  {
    name: 'TheraConnect', img: 'theraconnect', alt: 'A therapist guiding a client who is wearing a VR headset',
    text: 'A virtual therapy platform. Clients, including people in exposure therapy, meet their therapist in a calm virtual space, in real time. Trials drew positive feedback from mental health professionals.',
    big: 'Real time', unit: 'sessions with a therapist in VR', role: 'Lead developer',
    tech: 'Unity, C#, Photon Engine, Azure Cognitive Services',
    url: 'https://theraconnect.ca', cta: 'Visit TheraConnect',
  },
  {
    name: 'Virtual Realty 360', img: 'virtual-realty-360', alt: 'Cutaway 3D scan of a two-storey house',
    text: 'Walk through a property in VR before you visit it. Full 360-degree tours, with smooth moves from room to room.',
    big: '30%', unit: 'more engagement on partner listings', role: 'Lead developer',
    tech: 'Unity, Photon Engine, Meta XR SDKs',
    url: 'https://virtualrealty360.com', cta: 'Take a tour',
  },
];
export const also = {
  name: 'Harmony-NG for iOS',
  text: 'An iPhone and iPad remote for Harmony Hubs running Harmony-NG firmware. In public beta on TestFlight.',
  url: '/harmony-ng-ios/', cta: 'Join the beta',
};

export const jobs = [
  {
    org: 'Canadian National Railway', role: 'Software Engineer', when: 'April 2022 to now',
    points: [
      'Build C# and ASP.NET MVC modules that automate workflows and connect legacy systems.',
      'Sped up data processing and migration by 30% with SQL Server Integration Services.',
      'Built OAuth 2.0 integrations on the Microsoft Graph API.',
      'Run the TFS pipelines that ship it all.',
    ],
  },
  {
    org: 'Corporate Networks', role: 'IT Admin and Systems Engineer', when: 'June 2020 to June 2021',
    points: [
      'Cut software deployment time by 50% with PowerShell automation.',
      'Designed an inventory system on SQL Server and PowerApps to track hardware.',
      'Supported clients across several industries through ConnectWise.',
    ],
  },
];

export const skills = [
  ['Languages', 'C#, C++, Python, PowerShell, Java, MATLAB, SQL, JavaScript'],
  ['VR and AR', 'Unity, XR Toolkit, Photon Engine, Meta XR SDKs, Gaussian splatting'],
  ['Machine learning', 'TensorFlow, Keras, PyTorch, scikit-learn, NumPy, Pandas'],
  ['Mechanical and 3D', 'SolidWorks, Blender, Abaqus, FEA, kinematics, dynamics, material selection'],
  ['Hardware', 'Altium PCB design, Arduino, Raspberry Pi, Quartus, VHDL, Verilog'],
  ['Web and data', '.NET, ASP.NET MVC, Django, Flask, REST, SQL Server, PostgreSQL, MySQL'],
  ['Cloud and delivery', 'Azure, Docker, Kubernetes, Ansible Tower, GitLab CI/CD, Jenkins'],
  ['Parallel computing', 'CUDA, OpenMP'],
];

export const schools = [
  { name: 'Massachusetts Institute of Technology', what: 'Applied Data Science and Machine Learning', when: '2024',
    text: 'Malaria detection capstone, street-number recognition on SVHN, a product recommendation engine and a GPT-3 support chatbot.' },
  { name: 'University of Toronto', what: 'XR/VR Software Development with Unity', when: '2023',
    text: 'AR object placement with ARKit, a VR physics lesson with hand tracking, spatial mapping and gesture controls.' },
  { name: 'University of British Columbia', what: 'B.A.Sc. Mechanical Engineering, minor in Computer Science', when: '2022',
    text: 'Built an autonomous grow chamber with custom PCBs and PID control, helped develop a tougher concrete, and founded the Agricultural Robotics Club around a FarmBot.' },
  { name: 'Westwood Community High School', what: 'High school diploma', when: '2016',
    text: 'Model UN, student council, Project Kenya fundraising, and Clarity, a screen-cleaner company co-founded through Junior Achievement.' },
];
