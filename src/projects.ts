export const projectCategories = ['AI & ML', 'Web apps', 'Data & systems'] as const

type Project = {
  id: string
  title: string
  category: typeof projectCategories[number]
  description: string
  detail: string
  benchmark?: { result: string; context: string }
  stack: string[]
  repository?: string
  demo?: string
  artwork: 'vectors' | 'workspace' | 'database' | 'chart' | 'memorial' | 'campus'
  color: string
}

const github = 'https://github.com/Arghyadevs'

export const projects: Project[] = [
  {
    id: 'creaitr',
    title: 'creAItr.',
    category: 'AI & ML',
    description: 'An AI creative workspace with document and news retrieval and live-streamed chat.',
    detail: 'On a four-person team, I built the Flask backend that indexes PDF pages and RSS and NewsAPI articles in ChromaDB. A background job refreshes the news. I also implemented Server-Sent Events for streaming chat, using an NVIDIA-hosted model with automatic Gemini fallback.',
    benchmark: {
      result: '100% Recall@3 on 20 queries',
      context: 'In a rerunnable benchmark of 20 hand-labeled queries on a single 20-page PDF, retrieval reached 100% Recall@3 and 0.92 mean reciprocal rank. Search averaged 81 ms on an Apple M4.',
    },
    stack: ['React', 'Flask', 'ChromaDB', 'MongoDB', 'Gemini'],
    repository: 'https://github.com/aasaan-hainn/creAItr.',
    demo: 'https://creaitr.vercel.app/',
    artwork: 'workspace',
    color: '#fca37d',
  },
  {
    id: 'neuralflix',
    title: 'NeuralFlix',
    category: 'AI & ML',
    description: 'Movie and TV recommendations that match the feel of a story.',
    detail: 'I built a recommender over 1,778 movies and TV series using 768-dimensional all-mpnet-base-v2 embeddings of TMDB genres, cast, directors, plots, and keywords. The FastAPI endpoint runs exact cosine-similarity search with FAISS IndexFlatIP and returns ranked matches with reasons. I built the Next.js interface and proxy route for TMDB posters.',
    benchmark: {
      result: '1.8 ms P95 in local testing',
      context: 'The search endpoint recorded 1.8 ms P95 latency across 50 local requests.',
    },
    stack: ['Next.js', 'FastAPI', 'FAISS', 'Sentence Transformers'],
    repository: `${github}/neuralflix`,
    demo: 'https://neuralflix.arghyadevs.dev/',
    artwork: 'vectors',
    color: '#b7a0ff',
  },
  {
    id: 'algoguard',
    title: 'AlgoGuard AI',
    category: 'AI & ML',
    description: 'A dashboard for auditing model fairness and comparing ways to reduce bias.',
    detail: 'On a four-person team, I built the scikit-learn audit pipeline, FastAPI backend, and Next.js dashboard. The pipeline compares feature removal, reweighting, and random undersampling against logistic regression using statistical parity and equal-opportunity differences. I integrated a teammate’s C++ similarity-graph module, and Gemini summarizes the metrics in multiple languages.',
    benchmark: {
      result: '65–86% reduction in measured disparity',
      context: 'On 2,000 synthetic records with injected label bias, mitigation reduced mean absolute statistical parity difference by 65–86% across 30 seeds. Accuracy moved from 79.4% to 77.0–78.2%.',
    },
    stack: ['scikit-learn', 'FastAPI', 'Next.js', 'C++', 'Gemini'],
    repository: 'https://github.com/AlgoInfluencers/AlgoGuard-AI',
    demo: 'https://algoguard.arghyadevs.dev/',
    artwork: 'chart',
    color: '#e0aaf4',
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
