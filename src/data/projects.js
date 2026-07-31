// Projects content.
// Shape: Project { title, description, image, tags: string[], link? }
// `link` is optional; when absent the card renders without a link control.

import tunisiaWeb from '@/assets/tunisia-web.png'
import browniesWeb from '@/assets/brownies-web.png'
import proxmoxHomelab from '@/assets/proxmox-homelab.png'
import sakuinDesign from '@/assets/sakuin-design.png'
import donesiaDesign from '@/assets/donesia-design.png'

export const projects = [
  {
    title: 'Islamic History in Tunisia - Educational Website Project',
    description:
      'Developed an educational website as a school project about the history of the arrival and ' +
      'spread of Islam in Tunisia. The website presents structured historical content, including ' +
      'timelines, key figures, and Islamic heritage, using a clear and educational web format. The ' +
      'project was built using AI-assisted development (vibe coding) to support content structuring ' +
      'and layout design.',
    image: tunisiaWeb,
    tags: ['AI-Assisted Development', 'Content Structuring', 'Web Content Presentation'],
    link: 'https://farkan-15.github.io/sejarah-islam-tunisia/',
  },
  {
    title: 'Brownies Manies - Simple Bakery Website',
    description:
      'Developed a simple static bakery website as a school project to showcase brownie products. ' +
      'The website focuses on visual presentation, product descriptions, and basic interactivity ' +
      'using front-end web technologies.',
    image: browniesWeb,
    tags: ['HTML', 'CSS', 'JavaScript (Basic)'],
    link: 'https://farkan-15.github.io/Brownies-Manies/',
  },
  {
    title: 'Proxmox Homelab & Minecraft Server Deployment',
    description:
      'Built a personal homelab using Proxmox VE to deploy and manage a Minecraft server. This ' +
      'project involved virtualization setup, basic Linux server configuration, resource management, ' +
      'and hands-on experience with server administration in a local environment.',
    image: proxmoxHomelab,
    tags: ['Proxmox VE', 'Linux', 'Server Administration'],
    // No external link.
  },
  {
    title: 'SAKUIN - Mobile Finance Management App (UI/UX Design)',
    description:
      'Designed a mobile UI/UX for "SAKUIN", a personal finance management app, as part of the ' +
      'AMICTA 2025 competition held by Universitas Amikom Yogyakarta. The app allows users to record ' +
      'income and expenses, view financial graphs and summaries, and manage their personal budget ' +
      'with an intuitive and clean interface.',
    image: sakuinDesign,
    tags: ['UI/UX Design', 'Mobile App', 'Figma', 'AMICTA 2025'],
    link: 'https://www.figma.com/design/PQtPYPpvCyCWHoLCmnvIKO/SAKUIN-UI-UX-AFA-2?node-id=32-2&t=JQV9qgNdRizXcsUQ-1',
  },
  {
    title: 'Donesia - Digital Donation Website (UI/UX Design)',
    description:
      'Designed a website UI/UX for "Donesia", a digital donation platform, as part of the IT-CAS ' +
      '2025 competition held by Universitas Amikom Surakarta. The platform enables users to make ' +
      'digital donations to those in need, browse donation campaigns, and track their contributions ' +
      'through an accessible and user-friendly web interface.',
    image: donesiaDesign,
    tags: ['UI/UX Design', 'Web Design', 'Figma', 'IT-CAS 2025'],
    link: 'https://www.figma.com/design/IsyqAUDZm9dG0xD7N5vOOg/AFA---ITCAS?node-id=0-1&t=Y2uzWHby1iNGyTJH-1',
  },
]

export default projects
