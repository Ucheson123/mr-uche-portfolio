<script lang="ts">
    import { flip } from 'svelte/animate';
    import { fade, scale } from 'svelte/transition';
    import ProjectCard from '$lib/components/ProjectCard.svelte';
    import { projects } from '$lib/data/projects';
    import { reveal } from '$lib/actions/reveal';

    const categories = ['All', 'Frontend', 'Interaction', '3D'];
    let activeCategory = $state('All');

    // Reactive derivation updates instantly when activeCategory changes
    let filteredProjects = $derived(
        activeCategory === 'All' 
            ? projects 
            : projects.filter(p => p.category === activeCategory)
    );
</script>

<section id="work" class="flex-grow py-24 px-4 md:px-10 max-w-[1280px] mx-auto w-full lg:pl-[120px] relative z-10">
    <div use:reveal class="fade-in-blur transition-delay-100">
        <header class="mb-12 group cursor-default">
            <h2 class="font-display text-4xl md:text-5xl font-bold text-on-surface mb-4 transition-colors duration-300 group-hover:text-primary">
                Featured Projects
            </h2>
            <p class="font-body text-lg text-on-surface-variant max-w-2xl">
                A curated selection of my recent frontend engineering, web development, and interactive design work.
            </p>
        </header>

        <div class="flex flex-wrap gap-4 mb-12" role="tablist" aria-label="Project Categories">
            {#each categories as category}
                <button 
                    role="tab"
                    aria-selected={activeCategory === category}
                    onclick={() => activeCategory = category}
                    class="px-6 py-2 rounded-full font-mono text-sm transition-all duration-300 border focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-background hover:-translate-y-0.5 active:scale-95 active:duration-150
                    {activeCategory === category 
                        ? 'border-primary text-primary bg-primary/10 shadow-[0_0_15px_rgba(192,193,255,0.4)]' 
                        : 'border-outline/30 text-on-surface-variant hover:border-secondary/50 hover:text-secondary hover:shadow-lg hover:shadow-secondary/10'}"
                >
                    {category}
                </button>
            {/each}
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 relative min-h-[500px]">
            {#each filteredProjects as project (project.id)}
                <div 
                    animate:flip={{ duration: 400 }} 
                    in:scale={{ duration: 300, start: 0.95 }} 
                    out:fade={{ duration: 200 }}
                    class="h-full"
                >
                    <ProjectCard {project} />
                </div>
            {/each}
            
            {#if filteredProjects.length === 0}
                <div in:fade class="col-span-full flex flex-col items-center justify-center py-20 opacity-60">
                    <span class="material-symbols-outlined text-5xl mb-4 animate-pulse">folder_off</span>
                    <h3 class="font-display text-xl text-on-surface font-semibold mb-2">No projects found</h3>
                    <p class="font-body text-sm text-on-surface-variant text-center max-w-sm">
                        I am currently updating my portfolio. Please check back later or view the other categories.
                    </p>
                </div>
            {/if}
        </div>
    </div>
</section>