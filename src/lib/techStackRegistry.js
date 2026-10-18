import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaJava,
  FaHtml5,
  FaBootstrap,
  FaGithub,
  FaGitAlt,
  FaPhp,
  FaLaravel,
  FaGitlab,
  FaDocker,
  FaAws,
  FaFigma,
  FaStripe,
  FaLinux,
  FaNpm,
  FaSass,
  FaCode,
  FaServer,
  FaLayerGroup,
  FaTools,
} from 'react-icons/fa';
import {
  TbBrandJavascript,
  TbBrandTypescript,
  TbBrandNextjs,
  TbApi,
  TbBrandCSharp,
} from 'react-icons/tb';
import { RiTailwindCssFill } from 'react-icons/ri';
import { IoLogoCss3 } from 'react-icons/io5';
import {
  SiMongodb,
  SiExpress,
  SiReactrouter,
  SiVuedotjs,
  SiAngular,
  SiSvelte,
  SiRedux,
  SiFramer,
  SiVite,
  SiMui,
  SiChakraui,
  SiReactquery,
  SiJquery,
  SiNestjs,
  SiDjango,
  SiFastapi,
  SiFlask,
  SiSpringboot,
  SiGo,
  SiPostgresql,
  SiMysql,
  SiRedis,
  SiSqlite,
  SiFirebase,
  SiSupabase,
  SiPrisma,
  SiGraphql,
  SiKubernetes,
  SiVercel,
  SiNetlify,
  SiPostman,
  SiJsonwebtokens,
  SiNginx,
  SiWebpack,
  SiBun,
  SiJest,
  SiCypress,
  SiDotnet,
  SiRubyonrails,
} from 'react-icons/si';

export const TECH_CATEGORIES = {
  FRONTEND: 'frontend',
  BACKEND: 'backend',
  OTHER: 'other',
};

export const FRONTEND_TECH_LIST = [
  'React',
  'Next.js',
  'TypeScript',
  'JavaScript',
  'Tailwind CSS',
  'HTML5',
  'CSS3',
  'Vue.js',
  'Angular',
  'Svelte',
  'Redux',
  'Framer Motion',
  'Bootstrap',
  'Sass',
  'Vite',
  'React Router',
  'Material UI',
  'Chakra UI',
  'TanStack Query',
  'jQuery',
];

export const BACKEND_TECH_LIST = [
  'Node.js',
  'Express',
  'MongoDB',
  'PostgreSQL',
  'MySQL',
  'Python',
  'Django',
  'FastAPI',
  'Flask',
  'Java',
  'Spring Boot',
  'PHP',
  'Laravel',
  'Go',
  'Firebase',
  'Supabase',
  'Prisma',
  'Redis',
  'SQLite',
  'GraphQL',
  'REST API',
  'NestJS',
  'C#',
  '.NET',
  'Ruby on Rails',
];

export const OTHER_TECH_LIST = [
  'Git',
  'GitHub',
  'GitLab',
  'Docker',
  'Kubernetes',
  'AWS',
  'Vercel',
  'Netlify',
  'Postman',
  'Figma',
  'JWT',
  'Stripe',
  'Linux',
  'Nginx',
  'Webpack',
  'npm',
  'Bun',
  'Jest',
  'Cypress',
];

// Rich metadata map containing brand icons, brand hex colors, and category tags
export const TECH_METADATA = {
  // Frontend
  'React': { icon: FaReact, color: '#61DAFB', category: TECH_CATEGORIES.FRONTEND },
  'Next.js': { icon: TbBrandNextjs, color: '#000000', darkColor: '#FFFFFF', category: TECH_CATEGORIES.FRONTEND },
  'TypeScript': { icon: TbBrandTypescript, color: '#3178C6', category: TECH_CATEGORIES.FRONTEND },
  'JavaScript': { icon: TbBrandJavascript, color: '#F7DF1E', category: TECH_CATEGORIES.FRONTEND },
  'Tailwind CSS': { icon: RiTailwindCssFill, color: '#06B6D4', category: TECH_CATEGORIES.FRONTEND },
  'HTML5': { icon: FaHtml5, color: '#E34F26', category: TECH_CATEGORIES.FRONTEND },
  'CSS3': { icon: IoLogoCss3, color: '#1572B6', category: TECH_CATEGORIES.FRONTEND },
  'Vue.js': { icon: SiVuedotjs, color: '#4FC08D', category: TECH_CATEGORIES.FRONTEND },
  'Angular': { icon: SiAngular, color: '#DD0031', category: TECH_CATEGORIES.FRONTEND },
  'Svelte': { icon: SiSvelte, color: '#FF3E00', category: TECH_CATEGORIES.FRONTEND },
  'Redux': { icon: SiRedux, color: '#764ABC', category: TECH_CATEGORIES.FRONTEND },
  'Framer Motion': { icon: SiFramer, color: '#0055FF', category: TECH_CATEGORIES.FRONTEND },
  'Bootstrap': { icon: FaBootstrap, color: '#7952B3', category: TECH_CATEGORIES.FRONTEND },
  'Sass': { icon: FaSass, color: '#CC6699', category: TECH_CATEGORIES.FRONTEND },
  'Vite': { icon: SiVite, color: '#646CFF', category: TECH_CATEGORIES.FRONTEND },
  'React Router': { icon: SiReactrouter, color: '#CA4245', category: TECH_CATEGORIES.FRONTEND },
  'Material UI': { icon: SiMui, color: '#007FFF', category: TECH_CATEGORIES.FRONTEND },
  'Chakra UI': { icon: SiChakraui, color: '#319795', category: TECH_CATEGORIES.FRONTEND },
  'TanStack Query': { icon: SiReactquery, color: '#FF4154', category: TECH_CATEGORIES.FRONTEND },
  'jQuery': { icon: SiJquery, color: '#0769AD', category: TECH_CATEGORIES.FRONTEND },

  // Backend
  'Node.js': { icon: FaNodeJs, color: '#5FA04E', category: TECH_CATEGORIES.BACKEND },
  'Express': { icon: SiExpress, color: '#333333', darkColor: '#E0E0E0', category: TECH_CATEGORIES.BACKEND },
  'MongoDB': { icon: SiMongodb, color: '#47A248', category: TECH_CATEGORIES.BACKEND },
  'PostgreSQL': { icon: SiPostgresql, color: '#4169E1', category: TECH_CATEGORIES.BACKEND },
  'MySQL': { icon: SiMysql, color: '#4479A1', category: TECH_CATEGORIES.BACKEND },
  'Python': { icon: FaPython, color: '#3776AB', category: TECH_CATEGORIES.BACKEND },
  'Django': { icon: SiDjango, color: '#092E20', darkColor: '#44B78B', category: TECH_CATEGORIES.BACKEND },
  'FastAPI': { icon: SiFastapi, color: '#009688', category: TECH_CATEGORIES.BACKEND },
  'Flask': { icon: SiFlask, color: '#000000', darkColor: '#FFFFFF', category: TECH_CATEGORIES.BACKEND },
  'Java': { icon: FaJava, color: '#ED8B00', category: TECH_CATEGORIES.BACKEND },
  'Spring Boot': { icon: SiSpringboot, color: '#6DB33F', category: TECH_CATEGORIES.BACKEND },
  'PHP': { icon: FaPhp, color: '#777BB4', category: TECH_CATEGORIES.BACKEND },
  'Laravel': { icon: FaLaravel, color: '#FF2D20', category: TECH_CATEGORIES.BACKEND },
  'Go': { icon: SiGo, color: '#00ADD8', category: TECH_CATEGORIES.BACKEND },
  'Firebase': { icon: SiFirebase, color: '#FFCA28', category: TECH_CATEGORIES.BACKEND },
  'Supabase': { icon: SiSupabase, color: '#3ECF8E', category: TECH_CATEGORIES.BACKEND },
  'Prisma': { icon: SiPrisma, color: '#2D3748', darkColor: '#A0AEC0', category: TECH_CATEGORIES.BACKEND },
  'Redis': { icon: SiRedis, color: '#DC382D', category: TECH_CATEGORIES.BACKEND },
  'SQLite': { icon: SiSqlite, color: '#003B57', darkColor: '#00A3E0', category: TECH_CATEGORIES.BACKEND },
  'GraphQL': { icon: SiGraphql, color: '#E10098', category: TECH_CATEGORIES.BACKEND },
  'REST API': { icon: TbApi, color: '#65a30d', darkColor: '#C4F000', category: TECH_CATEGORIES.BACKEND },
  'NestJS': { icon: SiNestjs, color: '#E0234E', category: TECH_CATEGORIES.BACKEND },
  'C#': { icon: TbBrandCSharp, color: '#239120', category: TECH_CATEGORIES.BACKEND },
  '.NET': { icon: SiDotnet, color: '#512BD4', category: TECH_CATEGORIES.BACKEND },
  'Ruby on Rails': { icon: SiRubyonrails, color: '#CC0000', category: TECH_CATEGORIES.BACKEND },

  // Other / DevOps / Tools
  'Git': { icon: FaGitAlt, color: '#F05032', category: TECH_CATEGORIES.OTHER },
  'GitHub': { icon: FaGithub, color: '#181717', darkColor: '#F0F6FC', category: TECH_CATEGORIES.OTHER },
  'GitLab': { icon: FaGitlab, color: '#FC6D26', category: TECH_CATEGORIES.OTHER },
  'Docker': { icon: FaDocker, color: '#2496ED', category: TECH_CATEGORIES.OTHER },
  'Kubernetes': { icon: SiKubernetes, color: '#326CE5', category: TECH_CATEGORIES.OTHER },
  'AWS': { icon: FaAws, color: '#FF9900', category: TECH_CATEGORIES.OTHER },
  'Vercel': { icon: SiVercel, color: '#000000', darkColor: '#FFFFFF', category: TECH_CATEGORIES.OTHER },
  'Netlify': { icon: SiNetlify, color: '#00C7B7', category: TECH_CATEGORIES.OTHER },
  'Postman': { icon: SiPostman, color: '#FF6C37', category: TECH_CATEGORIES.OTHER },
  'Figma': { icon: FaFigma, color: '#F24E1E', category: TECH_CATEGORIES.OTHER },
  'JWT': { icon: SiJsonwebtokens, color: '#000000', darkColor: '#D63AFF', category: TECH_CATEGORIES.OTHER },
  'Stripe': { icon: FaStripe, color: '#635BFF', category: TECH_CATEGORIES.OTHER },
  'Linux': { icon: FaLinux, color: '#FCC624', category: TECH_CATEGORIES.OTHER },
  'Nginx': { icon: SiNginx, color: '#009639', category: TECH_CATEGORIES.OTHER },
  'Webpack': { icon: SiWebpack, color: '#8DD6F9', category: TECH_CATEGORIES.OTHER },
  'npm': { icon: FaNpm, color: '#CB3837', category: TECH_CATEGORIES.OTHER },
  'Bun': { icon: SiBun, color: '#FBF0DF', darkColor: '#FBF0DF', category: TECH_CATEGORIES.OTHER },
  'Jest': { icon: SiJest, color: '#C21325', category: TECH_CATEGORIES.OTHER },
  'Cypress': { icon: SiCypress, color: '#17202C', darkColor: '#69D3A7', category: TECH_CATEGORIES.OTHER },
};

// Common aliases mapping to canonical technology names
export const TECH_ALIASES = {
  'reactjs': 'React',
  'react.js': 'React',
  'nextjs': 'Next.js',
  'next': 'Next.js',
  'next.js': 'Next.js',
  'vue': 'Vue.js',
  'vuejs': 'Vue.js',
  'ts': 'TypeScript',
  'typescript': 'TypeScript',
  'js': 'JavaScript',
  'javascript': 'JavaScript',
  'tailwind': 'Tailwind CSS',
  'tailwindcss': 'Tailwind CSS',
  'html': 'HTML5',
  'html5': 'HTML5',
  'css': 'CSS3',
  'css3': 'CSS3',
  'nodejs': 'Node.js',
  'node': 'Node.js',
  'node.js': 'Node.js',
  'expressjs': 'Express',
  'express.js': 'Express',
  'express': 'Express',
  'mongo': 'MongoDB',
  'mongodb': 'MongoDB',
  'postgres': 'PostgreSQL',
  'postgresql': 'PostgreSQL',
  'mysql': 'MySQL',
  'c#': 'C#',
  'csharp': 'C#',
  'dotnet': '.NET',
  '.net': '.NET',
  'golang': 'Go',
  'rails': 'Ruby on Rails',
  'rubyonrails': 'Ruby on Rails',
  'framer': 'Framer Motion',
  'framermotion': 'Framer Motion',
  'react-router': 'React Router',
  'reactrouter': 'React Router',
  'mui': 'Material UI',
  'material-ui': 'Material UI',
  'chakra': 'Chakra UI',
  'chakra-ui': 'Chakra UI',
  'tanstack': 'TanStack Query',
  'tanstack query': 'TanStack Query',
  'react-query': 'TanStack Query',
  'react query': 'TanStack Query',
  'rest': 'REST API',
  'rest api': 'REST API',
  'restful api': 'REST API',
  'api': 'REST API',
};

/**
 * Infer category for a technology name if not explicitly set
 */
export function inferCategory(name) {
  if (!name || typeof name !== 'string') return TECH_CATEGORIES.OTHER;
  
  const normalized = name.trim().toLowerCase();
  
  // Check exact/alias match first
  const canonical = TECH_ALIASES[normalized] || Object.keys(TECH_METADATA).find(k => k.toLowerCase() === normalized);
  if (canonical && TECH_METADATA[canonical]) {
    return TECH_METADATA[canonical].category;
  }
  
  // Heuristic patterns
  if (/(react|vue|angular|svelte|html|css|tailwind|style|ui|frontend|front-end|dom|redux|web)/i.test(normalized)) {
    return TECH_CATEGORIES.FRONTEND;
  }
  if (/(node|express|backend|back-end|sql|mongo|db|database|server|api|django|flask|spring|fastapi|graphql|prisma|redis)/i.test(normalized)) {
    return TECH_CATEGORIES.BACKEND;
  }
  return TECH_CATEGORIES.OTHER;
}

/**
 * Retrieve comprehensive metadata for any tech name with fallbacks
 */
export function getTechDetails(name, explicitCategory) {
  if (!name || typeof name !== 'string') {
    return {
      name: 'Code',
      canonicalName: 'Code',
      icon: FaCode,
      color: '#65a30d',
      darkColor: '#C4F000',
      category: explicitCategory || TECH_CATEGORIES.OTHER,
    };
  }

  const cleanName = name.trim();
  const normalized = cleanName.toLowerCase();

  // Try alias
  const aliasTarget = TECH_ALIASES[normalized];
  if (aliasTarget && TECH_METADATA[aliasTarget]) {
    const meta = TECH_METADATA[aliasTarget];
    return {
      name: cleanName,
      canonicalName: aliasTarget,
      icon: meta.icon,
      color: meta.color,
      darkColor: meta.darkColor || meta.color,
      category: explicitCategory || meta.category,
    };
  }

  // Try case-insensitive lookup
  const exactKey = Object.keys(TECH_METADATA).find(k => k.toLowerCase() === normalized);
  if (exactKey && TECH_METADATA[exactKey]) {
    const meta = TECH_METADATA[exactKey];
    return {
      name: exactKey,
      canonicalName: exactKey,
      icon: meta.icon,
      color: meta.color,
      darkColor: meta.darkColor || meta.color,
      category: explicitCategory || meta.category,
    };
  }

  // Fallback for custom tech
  const category = explicitCategory || inferCategory(cleanName);
  let fallbackIcon = FaCode;
  if (category === TECH_CATEGORIES.FRONTEND) fallbackIcon = FaLayerGroup;
  else if (category === TECH_CATEGORIES.BACKEND) fallbackIcon = FaServer;
  else if (category === TECH_CATEGORIES.OTHER) fallbackIcon = FaTools;

  return {
    name: cleanName,
    canonicalName: cleanName,
    icon: fallbackIcon,
    color: '#65a30d',
    darkColor: '#C4F000',
    category,
    isCustom: true,
  };
}

/**
 * Convert legacy unstructured technologies array into structured techStack
 */
export function categorizeLegacyTechnologies(technologies = []) {
  const result = {
    frontend: [],
    backend: [],
    other: [],
  };

  if (!Array.isArray(technologies)) return result;

  technologies.forEach((tech) => {
    if (!tech || typeof tech !== 'string') return;
    const details = getTechDetails(tech);
    const cat = details.category || TECH_CATEGORIES.OTHER;
    if (cat === TECH_CATEGORIES.FRONTEND && !result.frontend.includes(details.name)) {
      result.frontend.push(details.name);
    } else if (cat === TECH_CATEGORIES.BACKEND && !result.backend.includes(details.name)) {
      result.backend.push(details.name);
    } else if (!result.other.includes(details.name)) {
      result.other.push(details.name);
    }
  });

  return result;
}

