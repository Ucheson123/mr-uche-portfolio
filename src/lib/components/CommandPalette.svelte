<script lang="ts">
    import { fade, fly } from 'svelte/transition';
    import { commandState } from '$lib/state/command.svelte';
    import { onMount } from 'svelte';

    let searchQuery = $state('');
    let searchInput: HTMLInputElement | undefined = $state();

    // The available commands
    const commands = [
        { id: 'home', label: 'Go to Home', icon: 'home', action: () => navigate('#home') },
        { id: 'projects', label: 'View Projects', icon: 'terminal', action: () => navigate('#work') },
        { id: 'contact', label: 'Initiate Contact', icon: 'mail', action: () => navigate('#contact') },
        { id: 'resume', label: 'Download Resume', icon: 'download', action: () => alert('Downloading...') },
        { id: 'theme', label: 'Toggle System Theme', icon: 'contrast', action: toggleTheme }
    ];

    let filteredCommands = $derived(
        commands.filter(cmd => cmd.label.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    // Global Keydown Listener
    function handleGlobalKeydown(e: KeyboardEvent) {
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
            e.preventDefault();
            commandState.toggle();
            if (commandState.isOpen) setTimeout(() => searchInput?.focus(), 50);
        }
        if (e.key === 'Escape' && commandState.isOpen) {
            commandState.close();
        }
    }

    function navigate(hash: string) {
        commandState.close();
        window.location.hash = hash;
        searchQuery = '';
    }

    function toggleTheme() {
        commandState.close();
        document.documentElement.classList.toggle('dark');
        localStorage.theme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
        searchQuery = '';
    }
</script>

<svelte:window onkeydown={handleGlobalKeydown} />

{#if commandState.isOpen}
    <div 
        role="button"
        tabindex="0"
        onclick={() => commandState.close()}
        onkeydown={(e) => e.key === 'Enter' && commandState.close()}
        transition:fade={{ duration: 200 }}
        class="fixed inset-0 z-[100] bg-background/80 backdrop-blur-sm"
    ></div>

    <div 
        transition:fly={{ y: -20, duration: 200 }}
        class="fixed top-[20%] left-1/2 -translate-x-1/2 w-full max-w-xl z-[101] px-4"
    >
        <div class="bg-surface border border-outline/30 rounded-xl shadow-2xl overflow-hidden flex flex-col">
            
            <div class="flex items-center px-4 border-b border-outline/20">
                <span class="material-symbols-outlined text-primary text-xl">search</span>
                <input 
                    bind:this={searchInput}
                    bind:value={searchQuery}
                    type="text" 
                    placeholder="Type a command or search..." 
                    class="w-full bg-transparent border-none focus:ring-0 text-on-surface font-body px-4 py-4 placeholder:text-on-surface-variant/50 outline-none"
                />
                <div class="flex gap-1">
                    <kbd class="font-mono text-xs bg-surface-container px-2 py-1 rounded text-on-surface-variant">ESC</kbd>
                </div>
            </div>

            <div class="max-h-80 overflow-y-auto p-2">
                {#if filteredCommands.length === 0}
                    <div class="px-4 py-8 text-center font-mono text-sm text-on-surface-variant">
                        No protocols found for "{searchQuery}"
                    </div>
                {:else}
                    <div class="px-2 py-1 mb-1 font-mono text-[10px] uppercase tracking-widest text-on-surface-variant/70">
                        System Actions
                    </div>
                    {#each filteredCommands as cmd}
                        <button 
                            onclick={cmd.action}
                            class="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-primary/10 hover:text-primary text-on-surface transition-colors text-left font-mono text-sm group"
                        >
                            <span class="material-symbols-outlined text-[18px] opacity-70 group-hover:opacity-100">{cmd.icon}</span>
                            {cmd.label}
                        </button>
                    {/each}
                {/if}
            </div>
        </div>
    </div>
{/if}