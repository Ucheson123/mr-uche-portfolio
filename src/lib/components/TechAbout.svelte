<!-- src/lib/components/TechAbout.svelte -->
<script lang="ts">
    import { onMount } from 'svelte';
    import * as THREE from 'three';

    const techArsenal = ['HTML', 'Pure Vanilla Javascript', 'React', 'Next.js', 'TypeScript', 'SvelteKit', 'Vue.js', 'Tailwind CSS', 'Three.js'];

    // This variable will hold our placeholder div
    let container: HTMLDivElement;

    onMount(() => {
        if (!container) return;

        let animationFrameId: number;
        const width = container.clientWidth;
        const height = container.clientHeight;

        // 1. Scene Setup
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        
        renderer.setSize(width, height);
        renderer.setPixelRatio(window.devicePixelRatio);
        container.appendChild(renderer.domElement);

        // 2. Create the "Engineering Hub" Core 
        const coreGeometry = new THREE.IcosahedronGeometry(1.5, 2);
        const coreMaterial = new THREE.MeshPhongMaterial({
            color: 0x6366f1,
            emissive: 0x4338ca,
            wireframe: true,
            transparent: true,
            opacity: 0.8
        });
        const core = new THREE.Mesh(coreGeometry, coreMaterial);
        scene.add(core);

        // 3. Create Floating Rings
        const rings: { mesh: THREE.Mesh; speed: number }[] = [];
        for (let i = 0; i < 3; i++) {
            const ringGeo = new THREE.TorusGeometry(3 + i * 0.8, 0.02, 16, 100);
            const ringMat = new THREE.MeshBasicMaterial({ 
                color: i % 2 === 0 ? 0x06b6d4 : 0x6366f1,
                transparent: true,
                opacity: 0.5
            });
            const ring = new THREE.Mesh(ringGeo, ringMat);
            ring.rotation.x = Math.random() * Math.PI;
            ring.rotation.y = Math.random() * Math.PI;
            scene.add(ring);
            rings.push({ mesh: ring, speed: 0.01 * (i + 1) });
        }

        // 4. Create Particles
        const particlesGeometry = new THREE.BufferGeometry();
        const particlesCount = 200;
        const posArray = new Float32Array(particlesCount * 3);

        for (let i = 0; i < particlesCount * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * 15;
        }
        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        const particlesMaterial = new THREE.PointsMaterial({
            size: 0.02,
            color: 0x06b6d4,
            transparent: true,
            opacity: 0.8
        });
        const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
        scene.add(particlesMesh);

        // 5. Lighting
        const light = new THREE.PointLight(0xffffff, 1, 100);
        light.position.set(5, 5, 5);
        scene.add(light);
        scene.add(new THREE.AmbientLight(0x404040));

        camera.position.z = 8;

        // 6. Mouse Interaction
        let mouseX = 0;
        let mouseY = 0;
        
        const handleMouseMove = (event: MouseEvent) => {
            mouseX = (event.clientX / window.innerWidth) * 2 - 1;
            mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
        };
        window.addEventListener('mousemove', handleMouseMove);

        // 7. Animation Loop
        const animate = () => {
            animationFrameId = requestAnimationFrame(animate);
            
            core.rotation.y += 0.005;
            core.rotation.x += 0.002;
            
            rings.forEach((r) => {
                r.mesh.rotation.x += r.speed * 0.5;
                r.mesh.rotation.y += r.speed;
            });
            
            particlesMesh.rotation.y += 0.001;
            
            // Subtle parallax effect
            camera.position.x += (mouseX * 2 - camera.position.x) * 0.05;
            camera.position.y += (mouseY * 2 - camera.position.y) * 0.05;
            camera.lookAt(scene.position);
            
            renderer.render(scene, camera);
        };

        // 8. Handle Window Resizing
        const handleResize = () => {
            if (!container) return;
            const newWidth = container.clientWidth;
            const newHeight = container.clientHeight;
            renderer.setSize(newWidth, newHeight);
            camera.aspect = newWidth / newHeight;
            camera.updateProjectionMatrix();
        };
        window.addEventListener('resize', handleResize);

        // Start animation
        animate();

        // 9. Cleanup Function (Crucial for Svelte)
        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('resize', handleResize);
            if (container && renderer.domElement) {
                container.removeChild(renderer.domElement);
            }
            renderer.dispose();
        };
    });
</script>

<section id="tech" class="py-24 max-w-7xl mx-auto px-6 md:px-16 min-h-[80vh] flex items-center relative z-10 w-full">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 w-full">
        
        <div class="flex group flex-col gap-8">
            <div class="flex items-center gap-4 group cursor-default">
                <div class="h-px w-12 bg-primary transition-all duration-500 group-hover:w-16 group-hover:bg-secondary"></div>
                <h2 class="font-mono text-sm text-primary uppercase tracking-widest transition-colors duration-500 group-hover:text-secondary">About & Tech</h2>
            </div>
            
            <h3 class="font-display text-4xl md:text-5xl text-on-surface font-bold leading-tight group-hover:text-primary">
                Building websites that look great and work perfectly.
            </h3>
            
            <p class="font-body text-lg text-on-surface-variant leading-relaxed">
                I specialize in turning beautiful designs into fast, reliable web applications. My goal is to create smooth, easy-to-use digital experiences that solve real business problems without the technical headaches.
            </p>

            <div class="glass-panel border border-outline/20 rounded-xl overflow-hidden mt-4 shadow-[0_0_30px_rgba(76,215,246,0.05)] transition-all duration-500 ease-out hover:-translate-y-2 hover:scale-[1.01] hover:shadow-2xl hover:shadow-primary/20 hover:border-primary/50 group">
                <div class="bg-surface-container-highest px-4 py-3 flex items-center border-b border-outline/10">
                    <div class="flex gap-2">
                        <div class="w-3 h-3 rounded-full bg-outline/50 transition-colors duration-300 group-hover:bg-red-500/80"></div>
                        <div class="w-3 h-3 rounded-full bg-outline/50 transition-colors duration-300 group-hover:bg-yellow-500/80"></div>
                        <div class="w-3 h-3 rounded-full bg-outline/50 transition-colors duration-300 group-hover:bg-green-500/80"></div>
                    </div>
                    <div class="mx-auto font-mono text-xs text-on-surface-variant transition-colors duration-300 group-hover:text-on-surface">developer_profile.sh</div>
                </div>
                
                <div class="p-6 font-mono">
                    <div class="flex gap-4 mb-6">
                        <span class="text-secondary">Uche@Portfolio:~$</span>
                        <span class="text-on-surface-variant transition-colors duration-300 group-hover:text-primary">./view_stats</span>
                    </div>
                    <div class="grid grid-cols-3 gap-4">
                        <div class="border-l-2 border-primary/30 pl-3 transition-all duration-300 group-hover:border-primary group-hover:translate-x-1">
                            <div class="text-[10px] uppercase text-on-surface-variant mb-1">Code Quality</div>
                            <div class="text-xl text-secondary font-bold">High</div>
                        </div>
                        <div class="border-l-2 border-primary/30 pl-3 transition-all duration-300 group-hover:border-primary group-hover:translate-x-1 delay-75">
                            <div class="text-[10px] uppercase text-on-surface-variant mb-1">HNG14 Level</div>
                            <div class="text-xl text-secondary font-bold">Stage 5</div>
                        </div>
                        <div class="border-l-2 border-primary/30 pl-3 transition-all duration-300 group-hover:border-primary group-hover:translate-x-1 delay-150">
                            <div class="text-[10px] uppercase text-on-surface-variant mb-1">Projects Built</div>
                            <div class="text-xl text-secondary font-bold">15+</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="flex flex-col gap-8 mt-8 lg:mt-0">
            <h3 class="font-display text-2xl text-on-surface hover:text-primary font-semibold">Tech Arsenal</h3>
            
            <div class="flex flex-wrap gap-3">
                {#each techArsenal as tech}
                    <button class="px-4 py-2 border border-outline/30 rounded-full font-mono text-sm text-on-surface transition-all duration-300 cursor-crosshair hover:-translate-y-1 hover:scale-105 hover:border-secondary hover:text-secondary hover:bg-secondary/10 hover:shadow-lg hover:shadow-secondary/20 active:scale-95 focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 dark:focus:ring-offset-background">
                        {tech}
                    </button>
                {/each}
            </div>
            
            <!-- 
              The placeholder is now functional! 
              'bind:this={container}' connects this HTML div to the Svelte logic above.
            -->
            <div 
                bind:this={container} 
                class="mt-4 flex-grow min-h-[250px] w-full rounded-xl border border-outline/10 bg-black/50 glass-panel overflow-hidden relative group transition-all duration-500 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10">
                <div class="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-50 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            </div>
        </div>
        
    </div>
</section>