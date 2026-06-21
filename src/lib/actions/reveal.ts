// src/lib/actions/reveal.ts
export function reveal(node: HTMLElement) {
    // Basic Intersection Observer placeholder
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add your CSS class that triggers the animation here
                node.classList.add('is-revealed'); 
            }
        });
    });

    observer.observe(node);

    return {
        destroy() {
            observer.disconnect();
        }
    };
}