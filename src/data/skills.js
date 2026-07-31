// Skills content.
// Shape: SkillCategory { name, skills: Skill[] }  where Skill { name, proficiency 0-100 }

export const skillCategories = [
  {
    name: 'Front-End Development',
    skills: [
      { name: 'HTML', proficiency: 90 },
      { name: 'CSS', proficiency: 80 },
      { name: 'JavaScript (Basic)', proficiency: 65 },
      { name: 'Vue.js', proficiency: 70 },
      { name: 'Responsive Web Design', proficiency: 75 },
    ],
  },
  {
    name: 'UI/UX Design',
    skills: [
      { name: 'Wireframing (Basic)', proficiency: 60 },
      { name: 'UI Layout Design', proficiency: 70 },
      { name: 'Design Consistency', proficiency: 75 },
      { name: 'User-Centered Design (Basic)', proficiency: 55 },
    ],
  },
  {
    name: 'Backend & Database',
    skills: [
      { name: 'Laravel (Basic)', proficiency: 80 },
      { name: 'REST API', proficiency: 70 },
      { name: 'MySQL', proficiency: 75 },
      { name: 'Database Design (Basic)', proficiency: 55 },
    ],
  },
  {
    name: 'Server & Virtualization',
    skills: [
      { name: 'Proxmox VE', proficiency: 70 },
      { name: 'Virtual Machines (VM)', proficiency: 80 },
      { name: 'Linux', proficiency: 75 },
      { name: 'Server Deployment', proficiency: 70 },
    ],
  },
  {
    name: 'Networking (Basic)',
    skills: [
      { name: 'IP Addressing', proficiency: 75 },
      { name: 'Basic Routing', proficiency: 70 },
      { name: 'Network Topology', proficiency: 75 },
      { name: 'LAN Configuration', proficiency: 65 },
    ],
  },
]

export default skillCategories
