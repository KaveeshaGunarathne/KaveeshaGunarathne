import type { PortfolioImage } from './media'

export interface Project {
  id: string
  title: string
  category: string
  subtitle?: string
  context?: string
  role?: string
  overview: string
  problem: string
  implementation: string[]
  challenges: string
  outcomes: string
  lessons: string
  contributions?: string[]
  technologies: string[]
  accent?: 'indigo' | 'violet' | 'teal' | 'amber' | 'iris'
  images?: PortfolioImage[]
  repository?: string
  relatedRepository?: { label: string; url: string }
  demo?: string
  documentation?: string
}

export const projects: Project[] = [
  {
    id: 'eventpulse',
    repository: 'https://github.com/KaveeshaGunarathne/EventPulse',
    accent: 'indigo',
    title: 'EventPulse',
    category: 'Distributed systems',
    subtitle: 'Distributed Event-Driven Platform',
    overview: 'A distributed event-driven platform with automated development pipelines, asynchronous messaging and application observability.',
    problem: 'How can services exchange events asynchronously while keeping deployments repeatable and making service health visible?',
    challenges: 'Keep message processing reliable when delivery is repeated, and make service health visible across a distributed deployment.',
    outcomes: 'The project included Kafka workflows, automated testing and Azure deployment in GitHub Actions, and Grafana dashboards for health, latency and throughput.',
    lessons: 'The outbox and idempotent consumers address different parts of reliability. One ties events to state changes, and the other makes repeated delivery safe to process.',
    implementation: [
      'Kafka handles asynchronous workflows. The Transactional Outbox pattern keeps event records tied to state changes, and idempotent consumers account for repeated delivery.',
      'GitHub Actions automates testing, Docker builds and Azure deployments. Prometheus scrapes metrics that Grafana displays for health, latency and throughput.',
    ],
    contributions: [
      'Prepared the Software Requirements Specification and documented system requirements.',
      'Organised the product backlog for Agile sprint planning.',
      'Configured GitHub Actions for automated testing, container builds and Azure deployment.',
      'Set up Prometheus metrics scraping and Grafana dashboards for health, latency and throughput.',
      'Implemented Kafka workflows using the Transactional Outbox pattern and idempotent consumers.',
    ],
    technologies: ['.NET 10', 'Docker', 'Apache Kafka', 'Azure', 'PostgreSQL', 'GitHub Actions', 'Prometheus', 'Grafana'],
    images: [
      { src: '/images/projects/eventpulse/marketplace.png', alt: 'EventPulse marketplace with event search, filters, and upcoming events', width: 1281, height: 903, caption: 'Event discovery and search on the marketplace homepage.' },
      { src: '/images/projects/eventpulse/event-catalogue.png', alt: 'Full EventPulse homepage with six event cards and a footer', width: 445, height: 941, caption: 'Full-page view of the event catalogue.' },
    ],
  },
  {
    id: 'learnlink',
    repository: 'https://github.com/KaveeshaGunarathne/Y2S2SE_project_SchoolBoard',
    accent: 'violet',
    title: 'LearnLink',
    category: 'Backend resilience',
    subtitle: 'Resilient Web Platform & Data Infrastructure',
    overview: 'A web platform exploring backend resilience, caching, automated testing and development environment automation.',
    problem: 'How can the backend keep serving requests during cache outages and make setup repeatable across Windows and Linux?',
    challenges: 'Handle an unavailable cache and maintain repeatable setup steps across Windows and Linux.',
    outcomes: 'The backend included a PostgreSQL fallback, automated tests and health checks. Bash and PowerShell scripts supported setup on both platforms.',
    lessons: 'A cache fallback is a separate execution path worth testing. Health checks and repeatable setup scripts make that behaviour easier to inspect.',
    implementation: [
      'The Spring Boot backend uses Redis for caching and falls back to PostgreSQL when the cache is unavailable.',
      'Automated tests and Spring Boot Actuator support verification and health checks. Bash and PowerShell automate builds and environment setup.',
    ],
    contributions: [
      'Implemented Redis caching with PostgreSQL fallback during cache outages.',
      'Built automated test suites and configured Spring Boot Actuator health checks.',
      'Automated builds and environment setup on Linux and Windows with Bash and PowerShell.',
      'Supported requirements clarification and team coordination during the final sprint.',
    ],
    technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'Redis', 'React', 'Bash', 'PowerShell'],
  },
  {
    id: 'payment-consensus',
    repository: 'https://github.com/KaveeshaGunarathne/distributed-payment-system',
    accent: 'teal',
    title: 'Distributed Payment Consensus System',
    category: 'Distributed payments',
    overview: 'A distributed payment project exploring fault tolerance, state replication and event-driven communication.',
    problem: 'How can multiple nodes agree on payment state and handle scenarios where parts of the network cannot communicate?',
    challenges: 'Coordinate replicated payment state across multiple nodes in network partition scenarios.',
    outcomes: 'The project included a Java Raft consensus engine, Dockerised multi-node services, and Kafka-based event processing.',
    lessons: 'Consensus and event delivery solve different problems. Raft coordinates agreement on state, while Kafka carries events between components.',
    implementation: [
      'A Java payment consensus engine uses Raft to explore agreement and state replication across nodes, including network partition scenarios.',
      'Docker runs the multi-node services, while Apache Kafka handles event-driven processing.',
    ],
    contributions: [
      'Implemented a payment consensus engine using Raft.',
      'Worked with state replication and network partition scenarios.',
      'Containerised multi-node services with Docker.',
      'Implemented event-driven processing with Apache Kafka.',
    ],
    technologies: ['Java', 'Apache Kafka', 'Docker', 'Raft Consensus'],
  },
  {
    id: 'eagle-horizon',
    repository: 'https://github.com/KaveeshaGunarathne/eagle_horizon_BE',
    relatedRepository: { label: 'Frontend repository', url: 'https://github.com/KaveeshaGunarathne/eagle_horizon_FE' },
    accent: 'amber',
    title: 'Eagle Horizon',
    subtitle: 'Hardware Retail & Rental Management System',
    category: 'Full-Stack Development · Object-Oriented Design · Business Applications',
    context: 'Academic group project · SE2012 Object-Oriented Design and Analysis · 2025',
    role: 'Retail Management Module Developer',
    overview: 'A full-stack platform for a hardware store that brings retail product management, tool rentals, user administration, shopping cart operations and payments into one system.',
    problem: 'Give a hardware store a single system for selling products and renting tools while supporting the different tasks of customers and administrators.',
    implementation: [
      'The team used Java, Spring Boot, React and MySQL for the platform. The retail module covered product creation, viewing and search, with workflows for price, stock, category and availability.',
      'UML activity diagrams and use case scenarios modelled customer and administrator workflows before the retail module was integrated with the rest of the system.',
    ],
    challenges: 'Translate store requirements into object-oriented workflows and define responsibilities across the retail module and the wider platform.',
    outcomes: 'The group project brought retail, rentals, user administration, cart operations and payments together. My implementation focused on creating, viewing and searching retail products.',
    lessons: 'Activity diagrams and use cases helped connect business rules to specific customer and administrator actions.',
    contributions: [
      'Developed product creation, viewing and search functionality.',
      'Designed product management workflows for pricing, inventory, categories and availability.',
      'Modelled customer and administrator interactions with UML activity diagrams and use case scenarios.',
      'Applied object-oriented design principles to translate business requirements into software functionality.',
      'Collaborated with team members on module integration.',
    ],
    technologies: ['Java', 'Spring Boot', 'React.js', 'MySQL', 'Postman', 'UML'],
    images: [
      { src: '/images/projects/eagle-horizon/storefront.png', alt: 'Eagle Horizon storefront with links to shop products and view rentals', width: 1858, height: 862, caption: 'The storefront entry point for retail products and rentals.' },
      { src: '/images/projects/eagle-horizon/rentals.png', alt: 'Equipment rental services page with service features and an equipment search field', width: 1746, height: 862, caption: 'Customer-facing equipment rental page.' },
      { src: '/images/projects/eagle-horizon/sign-in.png', alt: 'Eagle Horizon sign-in screen with blank username and password fields', width: 1831, height: 847, caption: 'Account sign-in interface.' },
      { src: '/images/projects/eagle-horizon/site-footer.png', alt: 'Eagle Horizon footer with quick links, product categories, and business hours', width: 1881, height: 857, caption: 'Storefront footer and site navigation.' },
    ],
  },
  {
    id: 'bcd-mini-processor',
    accent: 'iris',
    title: 'Mini-Processor',
    subtitle: 'BCD Arithmetic & Digital Logic Design',
    category: 'Computer Architecture · Digital Electronics · Hardware Simulation',
    context: 'Individual academic project · IE1044 Digital Electronics · 2025',
    overview: 'A modular arithmetic processor simulated in Proteus. It adds, subtracts and multiplies single-digit Binary Coded Decimal (BCD) inputs and displays results across two decimal digits.',
    problem: 'Build a modular digital logic circuit that performs three arithmetic operations on decimal inputs and presents the result on seven-segment displays.',
    implementation: [
      'Gate-level full adders and BCD correction logic handle decimal addition. The subtraction path uses two’s complement arithmetic and detects negative results.',
      'The multiplication path forms partial products and uses Double Dabble to convert the binary result back to BCD.',
      'A hierarchical 4-to-1, 8-bit multiplexer selects the arithmetic output. Registers, seven-segment displays and status indicators complete the simulated design.',
    ],
    challenges: 'Correct invalid BCD results, convert binary products to BCD, resolve logic contention in Proteus and keep the display output stable.',
    outcomes: 'I simulated, tested and debugged the arithmetic circuits and integrated processor in Proteus. The design included an overflow indicator. Valid single-digit inputs cannot exceed the two-digit display range, so these inputs did not verify an overflow condition.',
    lessons: 'Testing arithmetic modules independently helps separate conversion and correction errors from integration issues such as logic contention and display instability.',
    contributions: [
      'Designed full adders from fundamental logic gates and implemented BCD correction.',
      'Designed two’s complement subtraction with negative result detection.',
      'Implemented multiplication with partial products and binary-to-BCD conversion with Double Dabble.',
      'Designed a hierarchical 4-to-1, 8-bit multiplexer for operation selection.',
      'Integrated arithmetic units, registers, seven-segment displays and status indicators.',
      'Simulated, tested and debugged individual circuits and the integrated processor.',
    ],
    technologies: ['Proteus', 'Digital Logic Gates', 'BCD Arithmetic', 'Multiplexers', 'Integrated Circuits', 'Registers', 'Combinational Logic'],
    images: [
      { src: '/images/projects/bcd-mini-processor/proteus-overview.png', alt: 'Integrated Proteus circuit with two decimal inputs, operation switches, and a two-digit answer display', width: 647, height: 382, caption: 'Integrated Mini-Processor simulation in Proteus.' },
      { src: '/images/projects/bcd-mini-processor/operation-selection.png', alt: 'Three Proteus screenshots showing addition, subtraction, and multiplication selected', width: 602, height: 417, caption: 'Operation selector in its three supported modes.' },
      { src: '/images/projects/bcd-mini-processor/arithmetic-circuit.png', alt: 'Adder, multiplier, and subtractor wired to an 8-bit multiplexer and output registers', width: 552, height: 305, caption: 'Arithmetic units and output-selection wiring.' },
    ],
  },
  {
    id: 'robotic-vacuum',
    accent: 'teal',
    title: 'Robotic Vacuum Cleaner',
    category: 'Robotics · Embedded Systems',
    context: 'Academic group project · IE1004 Computational Thinking · October 2024',
    overview: 'A robotic vacuum prototype that uses ultrasonic sensing to navigate around obstacles and a mobile app for manual control and air-quality status.',
    problem: 'Design a compact cleaner that can navigate obstacles while running its suction system and reporting air-quality status.',
    implementation: [
      'The team programmed an Arduino Uno to control obstacle avoidance using an ultrasonic sensor.',
      'An ESP32 handled manual navigation commands and air-quality status in the app. The circuit diagram shows a logic-level converter between the controller circuits.',
    ],
    challenges: 'The team reported reduced suction as the dustbin filled, weaker cleaning in corners, and difficulty moving on carpet.',
    outcomes: 'The team evaluated obstacle detection and cleaning on hardwood, tile, and carpet in controlled trials. The report describes better cleaning on smooth surfaces than on carpet.',
    lessons: 'Navigation and cleaning need separate tests. Avoiding obstacles does not guarantee good cleaning coverage, especially along edges or on uneven surfaces.',
    technologies: ['Arduino Uno', 'ESP32', 'Ultrasonic Sensing', 'Arduino IDE'],
    images: [
      { src: '/images/projects/robotic-vacuum/top-view.png', alt: 'Top-view design showing the vacuum chassis, front ultrasonic sensor and suction tube', width: 614, height: 448, caption: 'Top-view design from the team report, page 25.' },
      { src: '/images/projects/robotic-vacuum/circuit.png', alt: 'Wiring diagram showing the Arduino Uno, ultrasonic sensor, motors, ESP32, and logic-level converter', width: 982, height: 474, caption: 'Circuit diagram from the team report, page 26.' },
    ],
  },
]
