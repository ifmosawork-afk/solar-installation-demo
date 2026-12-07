/**
 * Page content that is NOT company-specific (services, gallery, process,
 * testimonials). Company details live in src/config/siteConfig.js.
 *
 * Images live in /public/img and are served through the Netlify Image CDN
 * (see src/lib/image.js), so swapping a photo = replacing the file here.
 */

export const navLinks = [
  { label: 'Home', href: '/#home', id: 'home' },
  { label: 'About Us', href: '/#about', id: 'about' },
  { label: 'Solar Solutions', href: '/#solutions', id: 'solutions' },
  { label: 'Projects', href: '/#projects', id: 'projects' },
  { label: 'Contact', href: '/#contact', id: 'contact' },
]

export const solutions = [
  {
    id: 'residential',
    title: 'Residential Solar Installation',
    short: 'Rooftop solar systems sized for your household, cutting monthly electricity bills and keeping the lights on.',
    image: 'residential.png',
    icon: 'House',
    idealFor: 'Homeowners, family homes, maisonettes and bungalows',
    includes: [
      'Site visit and roof suitability check',
      'System sized to your household consumption',
      'Panel, inverter and mounting installation',
      'Wiring, protection and safe grid or backup connection',
      'Hand-over walkthrough of your new system',
    ],
  },
  {
    id: 'commercial',
    title: 'Commercial Solar Installation',
    short: 'Scalable rooftop and carport systems that lower operating costs for offices, schools, farms and factories.',
    image: 'commercial.png',
    icon: 'Building2',
    idealFor: 'Offices, warehouses, schools, hospitals, hotels and farms',
    includes: [
      'Energy-use review based on your bills and load profile',
      'Engineered layout for rooftop, carport or ground mount',
      'Phased installation planned around your operations',
      'Monitoring set-up so you can track generation',
      'Maintenance options after commissioning',
    ],
  },
  {
    id: 'battery',
    title: 'Solar Battery Storage',
    short: 'Store daytime solar power for the evening and stay powered through outages with quiet, modern batteries.',
    image: 'battery.png',
    icon: 'BatteryCharging',
    idealFor: 'Homes and businesses that need dependable backup power',
    includes: [
      'Backup requirement assessment (essential vs whole-property loads)',
      'Lithium battery bank sizing and installation',
      'Changeover and protection equipment',
      'Integration with new or existing solar systems',
      'Guidance on getting the most from stored energy',
    ],
  },
  {
    id: 'hybrid',
    title: 'Hybrid Solar Systems',
    short: 'The best of both worlds: solar, battery and grid working together for savings by day and backup by night.',
    image: 'hybrid.png',
    icon: 'Zap',
    idealFor: 'Properties wanting savings and uninterrupted power',
    includes: [
      'Hybrid inverter selection matched to your loads',
      'Solar array, battery storage and grid integration',
      'Automatic switching during power interruptions',
      'App or display monitoring where supported',
      'Room to expand capacity later',
    ],
  },
  {
    id: 'maintenance',
    title: 'Solar System Maintenance',
    short: 'Cleaning, inspection and health checks that keep your solar system performing the way it was designed to.',
    image: 'maintenance.png',
    icon: 'Wrench',
    idealFor: 'Owners of new or existing solar installations',
    includes: [
      'Panel cleaning and visual inspection',
      'Inverter, battery and wiring health checks',
      'Performance review against expected output',
      'Fault finding and repairs',
      'Scheduled service plans for peace of mind',
    ],
  },
  {
    id: 'water-heating',
    title: 'Solar Water Heating',
    short: 'Hot water heated by the sun, reducing the cost of electric geysers for homes, guesthouses and institutions.',
    image: 'water.png',
    icon: 'Droplets',
    idealFor: 'Homes, apartments, guesthouses, hotels and schools',
    includes: [
      'Hot water demand assessment',
      'Tank and collector sizing',
      'Rooftop installation and plumbing connection',
      'Electric backup element where required',
      'Servicing and descaling support',
    ],
  },
]

export const solutionOptions = [
  ...solutions.map((s) => s.title),
  'Not sure yet — please advise',
]

export const gallery = [
  { image: 'hero.png', title: 'Residential Rooftop Installation', category: 'Residential', wide: true },
  { image: 'commercial.png', title: 'Commercial Rooftop Solar Array', category: 'Commercial' },
  { image: 'battery.png', title: 'Lithium Battery Storage System', category: 'Battery Storage' },
  { image: 'g1.png', title: 'Flat-Roof Residential System', category: 'Residential' },
  { image: 'g3.png', title: 'Inverter & Protection Equipment', category: 'Equipment' },
  { image: 'g2.png', title: 'Commercial Solar Carport', category: 'Commercial', wide: true },
  { image: 'hybrid.png', title: 'Hybrid Inverter & Battery Set-up', category: 'Equipment' },
  { image: 'g4.png', title: 'Ground-Mounted Agricultural Array', category: 'Commercial' },
  { image: 'residential.png', title: 'Tiled-Roof Home Installation', category: 'Residential', wide: true },
]

export const galleryCategories = ['All', 'Residential', 'Commercial', 'Battery Storage', 'Equipment']

export const processSteps = [
  {
    number: '01',
    title: 'Consultation',
    text: 'Tell us about your property and electricity requirements.',
    icon: 'Phone',
  },
  {
    number: '02',
    title: 'System Assessment',
    text: 'We assess your energy needs and recommend a suitable solution.',
    icon: 'ClipboardList',
  },
  {
    number: '03',
    title: 'Professional Installation',
    text: 'Our team installs your solar system.',
    icon: 'HardHat',
  },
  {
    number: '04',
    title: 'Start Generating Solar Energy',
    text: 'Enjoy the benefits of your new solar installation.',
    icon: 'SunMedium',
  },
]

export const whyChooseUs = [
  { title: 'Tailored solar solutions', text: 'Every system is designed around your property, usage and budget — never one-size-fits-all.' },
  { title: 'Professional installation', text: 'Careful, tidy workmanship from a trained installation team.' },
  { title: 'Quality solar equipment', text: 'Reputable panels, inverters and batteries chosen for dependable performance.' },
  { title: 'Transparent quotations', text: 'Clear, itemised quotes so you know exactly what you are paying for.' },
  { title: 'Ongoing customer support', text: 'Help and servicing long after your system is switched on.' },
  { title: 'Solutions for homes and businesses', text: 'From a single household to a multi-building commercial site.' },
]

/**
 * DEMO TESTIMONIALS — sample content for demonstration only.
 * Replace with genuine customer reviews (and set `isDemo: false` in
 * src/components/Testimonials.jsx) before using this site for a real company.
 */
export const testimonials = [
  {
    quote:
      'The team explained every option clearly, gave us a quotation we could actually understand and installed the system without disrupting our home.',
    name: 'Sample Customer',
    role: 'Homeowner · Residential installation',
  },
  {
    quote:
      'Our power bills were a major monthly cost. The assessment was thorough and the installation was planned around our working hours.',
    name: 'Sample Business Client',
    role: 'Business owner · Commercial installation',
  },
  {
    quote:
      'Adding battery storage means we stay powered through outages. Support after installation has been responsive and helpful.',
    name: 'Sample Customer',
    role: 'Property owner · Hybrid system with battery',
  },
]
