<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import CommandPalette from '$lib/components/CommandPalette.svelte';
	import { commandState } from '$lib/state/command.svelte';

	let { children } = $props();
	let isDark = $state(false);

	// Theme initialization & persistence
	onMount(() => {
		if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
			isDark = true;
			document.documentElement.classList.add('dark');
		} else {
			document.documentElement.classList.remove('dark');
		}
	});

	function toggleTheme() {
		isDark = !isDark;
		if (isDark) {
			document.documentElement.classList.add('dark');
			localStorage.theme = 'dark';
		} else {
			document.documentElement.classList.remove('dark');
			localStorage.theme = 'light';
		}
	}
</script>

<CommandPalette />

<div class="min-h-screen flex flex-col selection:bg-brand selection:text-white">
	<nav class="p-6 flex justify-between items-center max-w-7xl mx-auto w-full">
		<a href="/" aria-label="Go to Home" class="hover:scale-105 transition-transform duration-300 focus:outline-none focus:ring-2 focus:ring-primary rounded-lg">
			<svg class="h-10 w-10" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path d="M20 30V60C20 71.0457 28.9543 80 40 80C51.0457 80 60 71.0457 60 60V30" stroke="url(#paint0_linear)" stroke-width="8" stroke-linecap="round"/>
				<path d="M80 30H65V80H80M65 55H75" stroke="url(#paint1_linear)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
				<defs>
					<linearGradient id="paint0_linear" x1="20" y1="30" x2="60" y2="80" gradientUnits="userSpaceOnUse">
						<stop stop-color="#6366f1"/>
						<stop offset="1" stop-color="#06b6d4"/>
					</linearGradient>
					<linearGradient id="paint1_linear" x1="65" y1="30" x2="80" y2="80" gradientUnits="userSpaceOnUse">
						<stop stop-color="#6366f1"/>
						<stop offset="1" stop-color="#06b6d4"/>
					</linearGradient>
				</defs>
			</svg>
		</a>
		<div class="flex items-center gap-4">		
			<button
				onclick={toggleTheme}
				class="relative flex items-center justify-center w-10 h-10 rounded-full bg-transparent border border-outline/20 hover:border-outline/40 hover:bg-surface-container/50 transition-all duration-300 text-on-surface-variant hover:text-on-surface group overflow-hidden"
				aria-label="Toggle Theme"
				title="Toggle Theme"
			>
				<span class="material-symbols-outlined text-[20px] absolute transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] {isDark ? 'translate-y-8 opacity-0 rotate-45' : 'translate-y-0 opacity-100 rotate-0'}">
					light_mode
				</span>
				
				<span class="material-symbols-outlined text-[20px] absolute transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] {isDark ? 'translate-y-0 opacity-100 rotate-0' : '-translate-y-8 opacity-0 -rotate-45'}">
					dark_mode
				</span>
			</button>
			
			<button 
				onclick={() => commandState.open()} 
				class="hover:text-secondary flex items-center gap-1 group"
				title="Open Command Palette (Cmd + K)"
				aria-label="Open Command Palette"
			>
				<span class="material-symbols-outlined text-on-surface-variant group-hover:text-secondary transition-colors duration-200" data-icon="terminal">terminal</span>
				<kbd class="hidden md:inline-block font-mono text-[10px] border border-outline/30 rounded px-1.5 py-0.5 ml-2 text-on-surface-variant group-hover:border-secondary/50 group-hover:text-secondary transition-colors">Cmd K</kbd>
			</button>
		</div>
	</nav>

	<main class="flex-grow">
		{@render children()}
	</main>
</div>