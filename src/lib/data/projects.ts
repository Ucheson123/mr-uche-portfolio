// src/lib/data/projects.ts

export type Project = {
    id: string;
    title: string;
    description: string;
    techStack: string[];
    category: 'Frontend' | 'Interaction' | '3D' | 'Fullstack';
    icon: string;
    link: string;
    image?: string;
};

export const projects: Project[] = [
    {
        id: 'p1',
        title: 'PM Gadgets Enterprise',
        description: 'PM Gadgets is an enterprise management platform for a multi-branch gadget business. It enables managers to monitor sales, revenue, inventory, and branch activity, manage products and stock levels, process payments, transfer products between branches, track orders, manage staff roles, and generate professional receipts for completed sales.',
        techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
        category: 'Fullstack',
        icon: 'store',
        link: 'https://pm-gadgets.vercel.app/',
        image: '/projects/pm-gadgets.png'
    },
    {
        id: 'p2',
        title: 'Carefinder',
        description: 'A comprehensive medical locator application built to solve a crucial real-world problem: helping users across Nigeria discover and connect with nearby healthcare facilities instantly. This project highlights my ability to architect robust, full-scale web applications, integrate complex data structures, and prioritize an accessible, user-centric experience.',
        techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
        category: 'Frontend',
        icon: 'local_hospital',
        link: 'https://carefinder-lqm4.vercel.app/',
        image: '/projects/carefinder.png'
    },
    {
        id: 'p3',
        title: 'Avid Dental Clinic',
        description: 'Avid Dental Clinic provides premier dental care in Ikeja, Lagos, focusing on a seamless patient experience. The platform features an intuitive online booking system for instant appointment scheduling, alongside detailed service catalogs covering treatments like implants and whitening. Patients can also explore educational blogs and specialist profiles.',
        techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase'],
        category: 'Fullstack',
        icon: 'dentistry',
        link: 'https://avid-dental-clinic-drab.vercel.app/',
        image: '/projects/Screenshot 2026-09-08 150330.png'
    },
    {
        id: 'p4',
        title: 'Invoice Management Application',
        description: 'A practical, business-ready tool designed for creating, editing, and tracking invoices. It features smart status filtering and a seamless light/dark mode toggle. This project showcases my ability to build reliable, everyday business software with a clean interface that keeps complex data perfectly organized.',
        techStack: ['React', 'TypeScript', 'Tailwind CSS'],
        category: 'Frontend',
        icon: 'Receipt', 
        link: 'https://hng-stage-2-invoice-app-inky.vercel.app/',
        image: '/projects/invoice.png'
    }
];