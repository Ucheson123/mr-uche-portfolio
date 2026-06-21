<script lang="ts">
    import { enhance } from '$app/forms';
    import { fade, fly } from 'svelte/transition';

    // We use Svelte 5 state to handle the UI feedback during submission
    let isSubmitting = $state(false);
    let formStatus = $state<'idle' | 'success' | 'error'>('idle');
</script>

<section id="contact" class="py-24 max-w-4xl mx-auto px-6 w-full flex flex-col items-center">
    <div class="text-center group mb-12">
        <h2 class="font-display text-4xl md:text-5xl font-bold text-on-surface mb-4 group-hover:text-primary">Get in Touch</h2>
        <p class="font-mono text-sm text-on-surface-variant tracking-widest uppercase">Let's build something great</p>
    </div>

    <div class="glass-panel w-full p-8 md:p-12 rounded-2xl relative overflow-hidden transition-all duration-500 ease-out hover:-translate-y-2 hover:scale-[1.01] hover:shadow-2xl hover:shadow-primary/20 hover:border-primary/50">
        
        {#if formStatus === 'success'}
            <div in:fade class="absolute inset-0 z-20 flex flex-col items-center justify-center bg-surface/90 backdrop-blur-md rounded-2xl">
                <span class="material-symbols-outlined text-6xl text-primary mb-4">check_circle</span>
                <h3 class="font-display text-2xl font-bold text-on-surface">Message Sent</h3>
                <p class="font-mono text-sm text-on-surface-variant mt-2">Thanks for reaching out. I'll get back to you shortly.</p>
                <button onclick={() => formStatus = 'idle'} class="mt-6 font-mono text-xs text-primary hover:underline uppercase tracking-widest">Send Another Message</button>
            </div>
        {/if}

        <form 
            method="POST" 
            class="flex flex-col gap-6 relative z-10"
            use:enhance={() => {
                isSubmitting = true;
                return async ({ result, update }) => {
                    isSubmitting = false;
                    if (result.type === 'success') {
                        formStatus = 'success';
                    } else {
                        formStatus = 'error';
                    }
                    update({ reset: false });
                };
            }}
        >
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="flex flex-col gap-2">
                    <label for="name" class="font-mono text-xs text-on-surface-variant uppercase tracking-widest">Full Name</label>
                    <input type="text" id="name" name="name" required disabled={isSubmitting}
                        class="bg-surface-container border border-outline/30 focus:border-primary focus:ring-1 focus:ring-primary rounded-lg px-4 py-3 text-on-surface font-body outline-none transition-all disabled:opacity-50" 
                        placeholder="John Doe" />
                </div>

                <div class="flex flex-col gap-2">
                    <label for="email" class="font-mono text-xs text-on-surface-variant uppercase tracking-widest">Email Address</label>
                    <input type="email" id="email" name="email" required disabled={isSubmitting}
                        class="bg-surface-container border border-outline/30 focus:border-primary focus:ring-1 focus:ring-primary rounded-lg px-4 py-3 text-on-surface font-body outline-none transition-all disabled:opacity-50" 
                        placeholder="johndoe@domain.com" />
                </div>
            </div>

            <div class="flex flex-col gap-2">
                <label for="protocol" class="font-mono text-xs text-on-surface-variant uppercase tracking-widest">Subject</label>
                <select id="protocol" name="protocol" disabled={isSubmitting}
                    class="bg-surface-container border border-outline/30 focus:border-primary focus:ring-1 focus:ring-primary rounded-lg px-4 py-3 text-on-surface font-body outline-none transition-all disabled:opacity-50 appearance-none">
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Project Proposal">Project Proposal</option>
                    <option value="Recruitment/Role">Recruitment / Role</option>
                </select>
            </div>

            <div class="flex flex-col gap-2">
                <label for="payload" class="font-mono text-xs text-on-surface-variant uppercase tracking-widest">Message</label>
                <textarea id="payload" name="payload" rows="5" required disabled={isSubmitting}
                    class="bg-surface-container border border-outline/30 focus:border-primary focus:ring-1 focus:ring-primary rounded-lg px-4 py-3 text-on-surface font-body outline-none transition-all disabled:opacity-50 resize-y" 
                    placeholder="How can I help you?"></textarea>
            </div>

            {#if formStatus === 'error'}
                <p in:fly={{ y: 10 }} class="text-red-400 font-mono text-sm">Message failed to send. Please verify your inputs and try again.</p>
            {/if}

            <button type="submit" disabled={isSubmitting}
                class="mt-4 glow-button bg-primary text-surface font-mono text-sm px-8 py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors disabled:opacity-50 w-full md:w-auto self-end">
                {#if isSubmitting}
                    <span class="material-symbols-outlined animate-spin">sync</span>
                    Sending...
                {:else}
                    Send Message
                    <span class="material-symbols-outlined">send</span>
                {/if}
            </button>
        </form>
    </div>
</section>