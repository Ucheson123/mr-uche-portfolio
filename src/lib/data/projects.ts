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
        title: 'Collins Tech Studio',
        description: 'Digital brand portal and business showcase featuring responsive adaptive design and fluid touch-friendly interactions.',
        techStack: ['HTML', 'CSS', 'JavaScript'],
        category: 'Interaction',
        icon: 'hub',
        link: '#'
    },
    {
        id: 'p4',
        title: 'Quantum-UI',
        description: 'A futuristic design system for WebGL environments, prioritizing zero-latency rendering and cinematic visual fidelity.',
        techStack: ['Svelte', 'Three.js', 'Tailwind'],
        category: '3D',
        icon: 'data_object',
        link: '#'
    },
    {
        id: 'p5',
        title: 'Carefinder',
        description: 'A websites designed to help users in Nigeria quickly locate medical centers.',
        techStack: ['Svelte', 'Three.js', 'Tailwind'],
        category: 'Frontend',
        icon: 'data_object',
        link: 'https://carefinder-lqm4.vercel.app/',
        image: '/projects/carefinder.png'
    }
];