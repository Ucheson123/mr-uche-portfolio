// src/lib/data/projects.ts

export type Project = {
    id: string;
    title: string;
    description: string;
    techStack: string[];
    category: 'Frontend' | 'Interaction' | '3D';
    icon: string;
    link: string;
    image?: string;
};

export const projects: Project[] = [
    {
        id: 'p1',
        title: 'E2EE Messenger',
        description: 'A fast, highly secure instant messaging application built with user privacy as the top priority. It features end-to-end encryption. This project showcases my ability to build safe, real-time communication tools that protect sensitive user data.',
        techStack: ['React', 'TypeScript', 'Tailwind', 'Zustand', 'Lucide React', 'Web Crypto API', 'Axios', 'LocalForage (IndexedDB)'],
        category: 'Frontend',
        icon: 'stream',
        link: 'https://hng-stage-4b-e2ee-app.vercel.app/login',
        image: '/projects/e2ee.png'
    },
    {
        id: 'p2',
        title: 'Invoice Management Application',
        description: 'A practical, business-ready tool designed for creating, editing, and tracking invoices. It features smart status filtering and a seamless light/dark mode toggle. This project showcases my ability to build reliable, everyday business software with a clean interface that keeps complex data perfectly organized.',
        techStack: ['React', 'TypeScript', 'Tailwind CSS'],
        category: 'Frontend',
        icon: 'Receipt', 
        link: 'https://hng-stage-2-invoice-app-inky.vercel.app/',
        image: '/projects/invoice.png'
    },
    {
        id: 'p3',
        title: 'Immersive Developer Portfolio',
        description: 'A high-performance personal portfolio built to demonstrate advanced frontend architecture and high-fidelity UI design. It features a fully integrated 3D WebGL environment, a custom interactive command palette, and smooth cinematic animations, showcasing my ability to bridge the gap between complex code and beautiful user experiences.',
        techStack: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'Three.js'],
        category: 'Interaction',
        icon: 'Monitor', 
        link: 'https://mr-uche-portfolio.vercel.app/',
        image: '/projects/portfolio.png'
    },
    {
        id: 'p4',
        title: 'Real-Time Data Dashboard',
        description: 'A high-performance enterprise dashboard built to process and visualize complex data instantly. Featuring dynamic interactive charts and highly organized activity feeds, this project proves my ability to architect scalable applications that help businesses make fast, data-driven decisions.',
        techStack: ['Vue.js', 'Pinia', 'ECharts', 'TanStack Table'],
        category: 'Frontend',
        icon: 'Activity', 
        link: 'https://real-time-dashboard-sooty.vercel.app/',
        image: '/projects/dashboard.png'
    },
    {
        id: 'p5',
        title: 'Carefinder',
        description: 'A comprehensive medical locator application built to solve a crucial real-world problem: helping users across Nigeria discover and connect with nearby healthcare facilities instantly. This project highlights my ability to architect robust, full-scale web applications, integrate complex data structures, and prioritize an accessible, user-centric experience.',
        techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
        category: 'Frontend',
        icon: 'local_hospital',
        link: 'https://carefinder-lqm4.vercel.app/',
        image: '/projects/carefinder.png'
    }
];