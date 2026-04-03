// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
    initThreeJS();
});

function initThreeJS() {
    const container = document.getElementById('canvas-container');
    if (!container) return;

    // Scene Setup
    const scene = new THREE.Scene();
    
    // Camera Setup
    const camera = new THREE.PerspectiveCamera(
        45, 
        container.clientWidth / container.clientHeight, 
        0.1, 
        1000
    );
    camera.position.z = 10;
    camera.position.x = 2; // offset to the left slightly

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0); // transparent bg
    container.appendChild(renderer.domElement);

    // Controls
    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 2;

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight.position.set(5, 5, 5);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    scene.add(dirLight);

    const pointLight = new THREE.PointLight(0x0ea5e9, 2, 50); // Primary cyan glow
    pointLight.position.set(-5, -2, 2);
    scene.add(pointLight);
    
    const pointLight2 = new THREE.PointLight(0x0ea5e9, 1.5, 50); // Accent glow
    pointLight2.position.set(5, -2, -2);
    scene.add(pointLight2);

    // ==========================================
    // PROCEDURALLY GENERATED PREMIUM MEDICAL CROSS (+)
    // ==========================================
    const crossGroup = new THREE.Group();

    // Material 1: Frosted Glass / Cyan Glow
    const glassMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x0ea5e9,
        metalness: 0.1,
        roughness: 0.2,
        transparent: true,
        opacity: 0.8,
        transmission: 0.5,
        clearcoat: 1.0
    });

    // Material 2: Polished White Edge
    const whiteMaterial = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.1,
        metalness: 0.5
    });

    // Create the '+' shape using two boxes
    const boxGeoH = new THREE.BoxGeometry(2.5, 0.7, 0.7);
    const boxGeoV = new THREE.BoxGeometry(0.7, 2.5, 0.7);

    const crossH = new THREE.Mesh(boxGeoH, glassMaterial);
    const crossV = new THREE.Mesh(boxGeoV, glassMaterial);
    
    // Add white "caps" or "core" for extra detail
    const coreH = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.4, 0.4), whiteMaterial);
    const coreV = new THREE.Mesh(new THREE.BoxGeometry(0.4, 2.6, 0.4), whiteMaterial);

    crossGroup.add(crossH);
    crossGroup.add(crossV);
    crossGroup.add(coreH);
    crossGroup.add(coreV);

    // Add a glowing "Aura" Ring (Torus) around the cross
    const ringGeo = new THREE.TorusGeometry(2, 0.05, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({ 
        color: 0x0ea5e9,
        transparent: true,
        opacity: 0.3
    });
    const auraRing = new THREE.Mesh(ringGeo, ringMat);
    auraRing.rotation.x = Math.PI / 2;
    crossGroup.add(auraRing);

    // Scale and position
    crossGroup.scale.set(1.2, 1.2, 1.2);
    scene.add(crossGroup);

    // ==========================================

    // Floating particles for "Aura" effect
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 300;
    const posArray = new Float32Array(particlesCount * 3);

    for(let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 15;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.05,
        color: 0x0ea5e9,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // Handle Mouse movement for slight parallax
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
    });

    // Animation Loop
    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);

        const elapsedTime = clock.getElapsedTime();

        // Rotate the cross elegantly
        crossGroup.rotation.y = elapsedTime * 0.8;
        crossGroup.rotation.z = Math.sin(elapsedTime * 0.5) * 0.1;
        
        // Hover floating animation
        crossGroup.position.y = Math.sin(elapsedTime * 1.5) * 0.25;

        // Float particles
        particlesMesh.rotation.y = -elapsedTime * 0.05;
        particlesMesh.rotation.x = elapsedTime * 0.02;

        // Add subtle parallax based on mouse
        camera.position.x += (mouseX * 1.5 - (camera.position.x - 2)) * 0.05;
        camera.position.y += (-mouseY * 1.5 - camera.position.y) * 0.05;
        camera.lookAt(new THREE.Vector3(0, 0, 0));

        controls.update();
        renderer.render(scene, camera);
    }

    animate();

    // Resize Handler
    window.addEventListener('resize', () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });
}
