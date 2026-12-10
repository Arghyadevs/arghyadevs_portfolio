export const projectCategories = ['AI & ML', 'Web apps', 'Data & systems'] as const

type Project = {
  id: string
  title: string
  category: typeof projectCategories[number]
  description: string
  detail: string
  stack: string[]
  repository?: string
  demo?: string
  artwork: 'vectors' | 'workspace' | 'database' | 'chart' | 'memorial' | 'campus'
  color: string
}

const github = 'https://github.com/Arghyadevs'

export const projects: Project[] = [
  {
    id: 'neuralflix',
    title: 'NeuralFlix',
    category: 'AI & ML',
    description: 'Movie and TV recommendations that match the feel of a story.',
    detail: 'NeuralFlix uses a transformer model to represent 1,048 movies and series as 768-dimensional embeddings. FAISS searches those vectors for similar themes and story descriptions, with a FastAPI backend and a Next.js interface for discovery.',
    stack: ['Next.js', 'FastAPI', 'FAISS', 'Python'],
    repository: `${github}/neuralflix`,
    artwork: 'vectors',
    color: '#b7a0ff',
  },
  {
    id: 'creaitr',
    title: 'creAItr.',
    category: 'AI & ML',
    description: 'One workspace for brainstorming, organizing, and making things with AI.',
    detail: 'A full-stack creative workspace with streaming AI chat, retrieval over project documents using ChromaDB, and Kanban boards. It brings video and photo editing, a drawing canvas, and a rich text editor into the same workspace.',
    stack: ['React', 'Flask', 'ChromaDB', 'MongoDB'],
    repository: `${github}/creAItr.`,
    artwork: 'workspace',
    color: '#fca37d',
  },
  {
    id: 'waretrack',
    title: 'WareTrack',
    category: 'Data & systems',
    description: 'An Oracle inventory engine for purchasing, fulfillment, and stock transfers.',
    detail: 'PL/SQL packages handle reservations, shipments, and inter-warehouse transfers. Constraints, transaction logging, and row-level locking help keep stock levels consistent across concurrent operations.',
    stack: ['Oracle Database', 'PL/SQL', 'SQL'],
    repository: `${github}/WareTrack-Warehouse-Management-Database-System`,
    artwork: 'database',
    color: '#81e8ce',
  },
  {
    id: 'retail-sales',
    title: 'Retail Sales Dashboard',
    category: 'Data & systems',
    description: 'An interactive Excel dashboard built from over 31,000 e-commerce orders.',
    detail: 'PivotTables, charts, and slicers let viewers compare monthly sales, regional revenue, order status, and sales channels. The dashboard also breaks down purchase patterns by customer age group and gender.',
    stack: ['Excel', 'PivotTables', 'Data visualization'],
    repository: `${github}/Sales-Data-Analysis`,
    artwork: 'chart',
    color: '#cfef85',
  },
  {
    id: 'operation-tribute',
    title: 'Operation: Tribute',
    category: 'Web apps',
    description: 'An interactive digital memorial honoring Indian Army soldiers.',
    detail: 'The memorial pairs a historical timeline with profiles of Param Vir Chakra recipients, a searchable memorial wall, and a virtual candle tribute. Framer Motion adds movement to the experience.',
    stack: ['Next.js', 'TypeScript', 'Framer Motion'],
    repository: `${github}/Indian-Army`,
    demo: 'https://indian-army-love.vercel.app/',
    artwork: 'memorial',
    color: '#f2bc73',
  },
  {
    id: 'campussite',
    title: 'CampusSite',
    category: 'Web apps',
    description: 'A college information portal for Techno Main Salt Lake.',
    detail: 'The static React site organizes campus information in a responsive interface. It uses lazy-loaded routes and a GitHub Actions pipeline for deployment to AWS S3.',
    stack: ['React', 'Vite', 'AWS S3', 'GitHub Actions'],
    repository: `${github}/CampusSite`,
    artwork: 'campus',
    color: '#a1bcff',
  },
  {
    id: 'algoguard',
    title: 'AlgoGuard AI',
    category: 'AI & ML',
    description: 'A collaborative project for evaluating bias and fairness in machine learning.',
    detail: 'Built for the GDG Solution Challenge, AlgoGuard focuses on giving teams a way to examine machine-learning models for fairness and potential bias.',
    stack: ['Python', 'Machine learning'],
    repository: 'https://github.com/algoinfluencers/gdg-solution-challenge',
    demo: 'https://algoguard-gdg.vercel.app/',
    artwork: 'chart',
    color: '#e0aaf4',
  },
  {
    id: 'nextstep',
    title: 'NextStep.AI',
    category: 'Web apps',
    description: 'A career assessment prototype that turns skills and interests into career suggestions.',
    detail: 'The React frontend guides visitors through an assessment and presents suggested career paths with salary and growth information. This prototype simulates the recommendations in the browser.',
    stack: ['React', 'Tailwind CSS', 'Vite'],
    repository: `${github}/Nextstep.AI`,
    artwork: 'workspace',
    color: '#a8b8ff',
  },
  {
    id: 'horizonease',
    title: 'HorizonEase',
    category: 'Web apps',
    description: 'A web application for tracking mental well-being.',
    detail: 'The responsive interface centers on tracking well-being over time through a dedicated web workspace.',
    stack: ['React', 'Tailwind CSS', 'Node.js'],
    demo: 'https://horizonease.vercel.app/',
    artwork: 'memorial',
    color: '#f2b0c7',
  },
  {
    id: 'attendaface',
    title: 'AttendaFace',
    category: 'AI & ML',
    description: 'A desktop attendance prototype with webcam recognition and CSV reporting.',
    detail: 'A Tkinter interface handles registration, local model training, attendance logging, and CSV export. The project uses OpenCV Haar cascades for face detection and an LBPH model for recognition.',
    stack: ['Python', 'OpenCV', 'Tkinter'],
    repository: `${github}/AttendaFace`,
    artwork: 'vectors',
    color: '#9ed8ea',
  },
]
