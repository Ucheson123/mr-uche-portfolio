// src/lib/state/command.svelte.ts
export const commandState = $state({
    isOpen: false,
    toggle() {
        this.isOpen = !this.isOpen;
    },
    close() {
        this.isOpen = false;
    },
    open() {
        this.isOpen = true;
    }
});