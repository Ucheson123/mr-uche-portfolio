<script lang="ts">
	import { onMount } from 'svelte';

	let canvas: HTMLCanvasElement;

	onMount(() => {
		if (!canvas) return;

		const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
		if (!gl) return;

		const vs = `
			attribute vec2 a_position;
			varying vec2 v_texCoord;
			void main() {
				v_texCoord = a_position * 0.5 + 0.5;
				gl_Position = vec4(a_position, 0.0, 1.0);
			}
		`;

		const fs = `
			precision highp float;
			uniform float u_time;
			vec2 u_resolution = vec2(1280.0, 720.0);
			varying vec2 v_texCoord;

			float hash(vec2 p) {
				p = fract(p * vec2(123.34, 456.21));
				p += dot(p, p + 45.32);
				return fract(p.x * p.y);
			}

			void main() {
				vec2 uv = v_texCoord;
				vec3 color = vec3(0.02, 0.02, 0.03);
				vec2 grid = fract(uv * 15.0 - u_time * 0.05);
				float line = smoothstep(0.02, 0.0, grid.x) + smoothstep(0.02, 0.0, grid.y);
				color += line * 0.02;
				color += (hash(uv + u_time) - 0.5) * 0.02;
				gl_FragColor = vec4(color, 1.0);
			}
		`;

		function createShader(type: number, src: string) {
			const shader = gl.createShader(type)!;
			gl.shaderSource(shader, src);
			gl.compileShader(shader);
			return shader;
		}

		const program = gl.createProgram()!;
		gl.attachShader(program, createShader(gl.VERTEX_SHADER, vs));
		gl.attachShader(program, createShader(gl.FRAGMENT_SHADER, fs));
		gl.linkProgram(program);
		gl.useProgram(program);

		const positionBuffer = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
		
		const posAttr = gl.getAttribLocation(program, 'a_position');
		gl.enableVertexAttribArray(posAttr);
		gl.vertexAttribPointer(posAttr, 2, gl.FLOAT, false, 0, 0);

		const uTime = gl.getUniformLocation(program, 'u_time');

		let animationFrame: number;
		function render(t: number) {
			if (!gl || !canvas) return;
			gl.viewport(0, 0, canvas.width, canvas.height);
			gl.uniform1f(uTime, t * 0.001);
			gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
			animationFrame = requestAnimationFrame(render);
		}

		function resize() {
			if (!canvas) return;
			canvas.width = window.innerWidth;
			canvas.height = window.innerHeight;
		}

		window.addEventListener('resize', resize);
		resize();
		animationFrame = requestAnimationFrame(render);

		return () => {
			cancelAnimationFrame(animationFrame);
			window.removeEventListener('resize', resize);
		};
	});
</script>

<canvas bind:this={canvas} class="fixed inset-0 z-0 opacity-40 mix-blend-screen pointer-events-none"></canvas>
<div class="fixed inset-0 z-0 bg-[linear-gradient(rgba(19,19,19,0)_50%,rgba(0,0,0,0.1)_50%)] bg-[length:100%_4px] pointer-events-none opacity-20"></div>