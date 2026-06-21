<!-- src/routes/+page.svelte -->
<script lang="ts">
    import { onMount } from 'svelte';
    import { fly, fade } from 'svelte/transition';
    import { cubicOut } from 'svelte/easing';

    // Import all our modular sections here in the root
    import BackgroundShader from '$lib/components/BackgroundShader.svelte';
    import TechAbout from '$lib/components/TechAbout.svelte'; 
    import ProjectShowcase from '$lib/components/ProjectShowcase.svelte';
    import ContactForm from '$lib/components/ContactForm.svelte';

    let initialized = $state(false);

    onMount(() => {
        initialized = true;
    });
</script>

<svelte:head>
    <title>Uche Esegbue // Frontend Engineer & Interaction Designer</title>
</svelte:head>

<!-- Core Visual Canvas Component -->
<BackgroundShader />

<main class="relative z-10 flex flex-col items-center justify-center w-full px-6 md:px-16">
    {#if initialized}
        <!-- HERO SECTION -->
        <section id="home" class="w-full flex flex-col items-center justify-center text-center py-20 relative min-h-[90vh]">
            <div class="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-6">
                
                <div in:fly={{ y: 20, duration: 800, delay: 100, easing: cubicOut }}
                     class="flex items-center gap-2 px-4 py-2 rounded-full border border-outline/30 glass-panel shadow-[0_0_15px_rgba(76,215,246,0.05)] cursor-default transition-all duration-300 hover:border-primary/50 hover:shadow-primary/20">
                    <span class="material-symbols-outlined text-secondary text-sm" style="font-variation-settings: 'FILL' 1;">terminal</span>
                    <span class="font-mono text-sm tracking-widest text-secondary uppercase">Open to new roles</span>
                </div>

                <h1 in:fly={{ y: 30, duration: 800, delay: 200, easing: cubicOut }}
                    class="font-display text-5xl md:text-7xl text-on-surface font-bold tracking-tighter leading-tight transition-all duration-500 hover:scale-[1.02]">
                    UCHE <span class="text-primary">ESEGBUE</span>
                </h1>

                <p in:fly={{ y: 30, duration: 800, delay: 300, easing: cubicOut }}
                   class="font-mono text-xl md:text-2xl text-on-surface/80 max-w-2xl tracking-wide">
                    FRONTEND ENGINEER
                </p>

                <p in:fly={{ y: 30, duration: 800, delay: 400, easing: cubicOut }}
                   class="font-body text-lg text-on-surface-variant max-w-xl mx-auto mt-2 leading-relaxed">
                    I build fast, secure, and beautiful web applications. From encrypted messaging platforms to real-time data dashboards, I turn complex technical problems into clean, easy-to-use digital experiences.
                </p>

                <div in:fly={{ y: 40, duration: 800, delay: 500, easing: cubicOut }}
                     class="flex flex-col sm:flex-row gap-6 mt-10 w-full sm:w-auto justify-center">
                    
                    <a href="#work" class="glow-button bg-primary text-surface font-mono text-sm px-8 py-4 rounded-lg flex items-center justify-center gap-2 transition-all duration-300 hover:-translate-y-1 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/30 active:scale-95">
                        Explore Projects
                        <span class="material-symbols-outlined">arrow_forward</span>
                    </a>
                    
                    <a href="/resume.pdf" target="_blank" class="bg-transparent border border-outline text-on-surface font-mono text-sm px-8 py-4 rounded-lg flex items-center justify-center gap-2 transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:text-secondary hover:bg-secondary/5 hover:shadow-lg hover:shadow-secondary/20 active:scale-95">
                        <span class="material-symbols-outlined">download</span>
                        Download Resume
                    </a>
                </div>
            </div>

            <div in:fade={{ delay: 1000, duration: 500 }}
                 class="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 animate-bounce cursor-default">
                <span class="font-mono text-xs text-on-surface uppercase tracking-widest">Scroll</span>
                <span class="material-symbols-outlined text-on-surface">keyboard_arrow_down</span>
            </div>
        </section>
    {/if}

    <!-- MOUNT YOUR COMPONENTS HERE -->
    <TechAbout />
    <ProjectShowcase />
    <ContactForm />

</main>