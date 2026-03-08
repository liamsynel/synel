/* synel-website/js/three-bg.js */
class ThreeBackground {
    constructor() {
        this.container = document.getElementById('three-bg');
        if (!this.container) return;

        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.container.appendChild(this.renderer.domElement);

        this.camera.position.z = 5;

        this.particles = null;
        this.spheres = [];
        this.lines = [];
        this.mouse = { x: 0, y: 0 };
        this.targetMouse = { x: 0, y: 0 };
        this.scroll = 0;

        this.init();
        this.animate();
        this.addEventListeners();
    }

    init() {
        // 1. Particles Network
        const particlesCount = window.innerWidth < 768 ? 100 : 250;
        const positions = new Float32Array(particlesCount * 3);
        const geometry = new THREE.BufferGeometry();

        for (let i = 0; i < particlesCount * 3; i++) {
            positions[i] = (Math.random() - 0.5) * 15;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        const material = new THREE.PointsMaterial({
            color: 0x800020,
            size: 0.05,
            transparent: true,
            opacity: 0.3
        });

        this.particles = new THREE.Points(geometry, material);
        this.scene.add(this.particles);

        // 2. Floating Spheres (Wireframe) - initially hidden or off-screen
        const sphereCount = 8;
        for (let i = 0; i < sphereCount; i++) {
            const geom = new THREE.IcosahedronGeometry(Math.random() * 0.4 + 0.1, 1);
            const mat = new THREE.MeshBasicMaterial({
                color: 0x800020,
                wireframe: true,
                transparent: true,
                opacity: 0
            });
            const sphere = new THREE.Mesh(geom, mat);
            
            sphere.position.set(
                (Math.random() - 0.5) * 12,
                -10 - Math.random() * 10, // Start below
                (Math.random() - 0.5) * 5
            );
            
            sphere.userData = {
                speedY: Math.random() * 0.02 + 0.01,
                rotSpeed: (Math.random() - 0.5) * 0.02,
                originalX: sphere.position.x
            };

            this.spheres.push(sphere);
            this.scene.add(sphere);
        }

        // 3. Dynamic Lines
        const lineMaterial = new THREE.LineBasicMaterial({
            color: 0x800020,
            transparent: true,
            opacity: 0
        });

        for (let i = 0; i < 40; i++) {
            const points = [];
            points.push(new THREE.Vector3((Math.random() - 0.5) * 15, (Math.random() - 0.5) * 15, (Math.random() - 0.5) * 10));
            points.push(new THREE.Vector3((Math.random() - 0.5) * 15, (Math.random() - 0.5) * 15, (Math.random() - 0.5) * 10));
            
            const lineGeom = new THREE.BufferGeometry().setFromPoints(points);
            const line = new THREE.Line(lineGeom, lineMaterial);
            this.lines.push(line);
            this.scene.add(line);
        }
    }

    addEventListeners() {
        window.addEventListener('mousemove', (e) => {
            this.targetMouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
            this.targetMouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
        });

        window.addEventListener('scroll', () => {
            this.scroll = window.scrollY;
        });

        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        // Smooth mouse movement
        this.mouse.x += (this.targetMouse.x - this.mouse.x) * 0.05;
        this.mouse.y += (this.targetMouse.y - this.mouse.y) * 0.05;

        // Scroll-based logic
        const s = this.scroll;

        // 1. Particles (0-200px)
        if (this.particles) {
            this.particles.rotation.y = this.mouse.x * 0.1 + s * 0.0005;
            this.particles.rotation.x = -this.mouse.y * 0.1 + s * 0.0002;
            
            // Drift vertically based on scroll
            this.particles.position.y = s * 0.002;
            
            if (s < 200) {
                this.particles.material.opacity = 0.3 + (s / 200) * 0.2;
            } else if (s > 400) {
                this.particles.material.opacity = Math.max(0.1, 0.5 - (s - 400) / 800); // Keep some particles visible
            }
        }

        // 2. Lines (200-400px)
        this.lines.forEach((line, i) => {
            if (s > 150 && s < 600) {
                line.material.opacity = Math.min(0.2, (s - 150) / 200);
                line.rotation.z += 0.001 * (i % 2 === 0 ? 1 : -1);
            } else {
                line.material.opacity *= 0.9;
            }
        });

        // 3. Spheres (400-600px)
        this.spheres.forEach(sphere => {
            if (s > 350) {
                sphere.material.opacity = Math.min(0.15, (s - 350) / 200);
                sphere.position.y += sphere.userData.speedY;
                sphere.rotation.x += sphere.userData.rotSpeed;
                sphere.rotation.y += sphere.userData.rotSpeed;
                
                // Floating effect
                sphere.position.x = sphere.userData.originalX + Math.sin(s * 0.002 + sphere.position.y) * 0.5;

                // Reset if too high
                if (sphere.position.y > 10) {
                    sphere.position.y = -10;
                }
            } else {
                sphere.material.opacity *= 0.9;
            }
        });

        // 4. Gradient Background (600-800px)
        if (s > 600) {
            const hue = (s - 600) * 0.1;
            const intensity = Math.min(0.05, (s - 600) / 2000);
            this.renderer.setClearColor(new THREE.Color(`hsl(${hue}, 20%, 98%)`), intensity);
        } else {
            this.renderer.setClearColor(0xfffcf9, 0);
        }

        this.renderer.render(this.scene, this.camera);
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new ThreeBackground();
});
