<script lang="ts">
    import type { Project } from '$lib/data/projects';
    
    let { project } = $props<{ project: Project }>();
</script>

<a 
    href={project.link} 
    target="_blank" 
    rel="noopener noreferrer"
    class="glass-panel rounded-xl overflow-hidden group transition-all duration-500 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/20 hover:border-primary/50 relative z-0 hover:z-10 flex flex-col h-full outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
>
    <div class="h-48 bg-surface-variant relative overflow-hidden">
        {#if project.image}
            <img 
                src={project.image} 
                alt="Screenshot of {project.title}" 
                class="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-surface/80 to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500"></div>
        {:else}
            <div class="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
                <span class="material-symbols-outlined text-4xl text-primary opacity-50 transition-all duration-500 group-hover:scale-125 group-hover:opacity-100">
                    {project.icon}
                </span>
            </div>
        {/if}
    </div>
    <div class="p-6 flex-grow flex flex-col relative bg-surface/50 backdrop-blur-sm">
        <div class="flex justify-between items-start mb-2">
            <h3 class="font-display text-2xl font-semibold text-on-surface transition-colors duration-300 group-hover:text-primary">
                {project.title}
            </h3>
            
            <div class="text-on-surface-variant transition-colors group-hover:text-primary">
                <span class="material-symbols-outlined transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">open_in_new</span>
            </div>
        </div>

        <p class="font-body text-base text-on-surface-variant flex-grow mb-6">
            {project.description}
        </p>

        <div class="flex flex-wrap gap-4 mt-auto">
            {#each project.techStack as tech}
                <span class="font-mono text-xs text-secondary/70 tracking-wide transition-colors duration-300 group-hover:text-secondary">
                    {tech}
                </span>
            {/each}
        </div>
    </div>
</a>