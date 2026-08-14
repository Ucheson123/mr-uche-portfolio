<script lang="ts">
	import { onMount } from 'svelte';
	import { fly, fade } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	
	// Import all our modular sections
	import BackgroundShader from '$lib/components/BackgroundShader.svelte';
	import TechAbout from '$lib/components/TechAbout.svelte'; // <-- Import the component here
	import ProjectShowcase from '$lib/components/ProjectShowcase.svelte';

	let initialized = $state(false);

	onMount(() => {
		initialized = true;
	});
</script>

<svelte:head>
	<title>Uche Esegbue // Frontend Engineer & Interaction Designer</title>
</svelte:head>

<BackgroundShader />

<div class="relative z-10 w-full">
	
	{#if initialized}
		<section id="home" class="flex flex-col items-center justify-center w-full min-h-screen px-6 md:px-16 max-w-7xl mx-auto pt-20">
			<div class="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-6 text-center">
				
				<div in:fly={{ y: 20, duration: 800, delay: 100, easing: cubicOut }} 
					class="flex items-center gap-2 px-4 py-2 rounded-full border border-outline/30 glass-panel">
					<span class="material-symbols-outlined text-secondary text-sm" style="font-variation-settings: 'FILL' 1;">terminal</span>
					<span class="font-mono text-sm tracking-widest text-secondary uppercase">System initialized</span>
				</div>

				<h1 in:fly={{ y: 30, duration: 800, delay: 200, easing: cubicOut }} 
					class="font-display text-5xl md:text-7xl text-on-surface font-bold tracking-tighter leading-tight drop-shadow-2xl">
					UCHE <span class="text-primary">ESEGBUE</span>
				</h1>

				<p in:fly={{ y: 30, duration: 800, delay: 300, easing: cubicOut }} 
					class="font-mono text-xl md:text-2xl text-on-surface/80 max-w-2xl tracking-wide">
					FRONTEND ENGINEER // INTERACTION DESIGNER
				</p>

				<p in:fly={{ y: 30, duration: 800, delay: 400, easing: cubicOut }} 
					class="font-body text-lg text-on-surface/70 max-w-xl mx-auto mt-2">
					Architecting high-fidelity digital experiences with engineering-grade precision and cinematic minimalism.
				</p>

				<div in:fly={{ y: 40, duration: 800, delay: 500, easing: cubicOut }} 
					class="flex flex-col sm:flex-row gap-6 mt-10 w-full sm:w-auto justify-center">
					<a class="glow-button bg-primary text-surface font-mono text-sm px-8 py-4 rounded-lg font-bold hover:shadow-[0_0_20px_rgba(76,215,246,0.4)] hover:scale-95 transition-all duration-200 flex items-center justify-center gap-2 border border-primary/50" href="#work">
						Explore Projects
						<span class="material-symbols-outlined">arrow_forward</span>
					</a>
					<a href="/resume/resume.pdf" target="_blank" class="bg-transparent border border-outline text-on-surface font-mono text-sm px-8 py-4 rounded-lg hover:bg-surface-container hover:border-secondary hover:text-secondary hover:scale-95 transition-all duration-200 flex items-center justify-center gap-2 glass-panel">
						<span class="material-symbols-outlined">download</span>
						Download Resume
					</a>
				</div>
			</div>

			<div in:fade={{ delay: 1000, duration: 500 }} 
				class="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 animate-bounce">
				<span class="font-mono text-xs text-on-surface uppercase tracking-widest">Scroll</span>
				<span class="material-symbols-outlined text-on-surface">keyboard_arrow_down</span>
			</div>
		</section>
	{/if}

	<TechAbout />

	<ProjectShowcase />

</div>