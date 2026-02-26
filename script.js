// Global variables
let scene, camera, renderer;
let products = [];
let model;
let raycaster = new THREE.Raycaster();
let mouse = new THREE.Vector2();
let selectedProduct = null;
let isModelLoaded = false;
let clock = new THREE.Clock();

// Initialize the 3D scene
function init() {
    // Create scene
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf8f5f0);
    scene.fog = new THREE.Fog(0xf8f5f0, 15, 30);

    // Create camera (eye-level viewpoint angled downward)
    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(3, 2.2, 7); // Standing eye-level
    camera.lookAt(0, 1.5, -2);

    // Create renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.5;
    document.body.appendChild(renderer.domElement);

    // Enhanced lighting setup for better visibility
    setupLights();

    // Create the room with all furniture
    createRoom();

    // Add all catalog lighting products
    createProducts();

    // Add click handler
    renderer.domElement.addEventListener('click', onClick);

    // Start animation loop
    animate();
}

function setupLights() {
    // Strong warm sunlight from window (right side)
    const sunLight = new THREE.DirectionalLight(0xfff5e6, 2.0);
    sunLight.position.set(8, 5, 2);
    sunLight.castShadow = true;
    sunLight.receiveShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    const d = 10;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.camera.near = 1;
    sunLight.shadow.camera.far = 15;
    scene.add(sunLight);

    // Fill light from left side (cooler)
    const fillLight = new THREE.DirectionalLight(0xe6f0ff, 1.2);
    fillLight.position.set(-5, 4, 4);
    scene.add(fillLight);

    // Ambient light for base illumination
    const ambientLight = new THREE.AmbientLight(0x404060, 0.8);
    scene.add(ambientLight);

    // Warm accent lights for the products
    const accentLight1 = new THREE.PointLight(0xffaa33, 1.5, 8);
    accentLight1.position.set(0, 2.5, -2);
    scene.add(accentLight1);

    const accentLight2 = new THREE.PointLight(0xffaa33, 1.2, 8);
    accentLight2.position.set(2, 2.5, -3);
    scene.add(accentLight2);

    const accentLight3 = new THREE.PointLight(0xffaa33, 1.2, 8);
    accentLight3.position.set(-2, 2.5, -3);
    scene.add(accentLight3);

    // Recessed ceiling lights
    for (let i = -3; i <= 3; i += 2) {
        for (let j = -4; j <= 0; j += 2) {
            const ceilingLight = new THREE.PointLight(0xffeedd, 1.0, 6);
            ceilingLight.position.set(i, 3.8, j);
            scene.add(ceilingLight);
        }
    }

    // Add light from window area
    const windowLight = new THREE.PointLight(0xfff5e6, 1.8, 12);
    windowLight.position.set(6, 3, -2);
    scene.add(windowLight);
}

function createRoom() {
    // Flooring - warm polished wood with better visibility
    const floorMat = new THREE.MeshStandardMaterial({
        color: 0x8b5a2b,
        roughness: 0.4,
        metalness: 0.1,
        emissive: new THREE.Color(0x000000)
    });
    
    const floorGeo = new THREE.PlaneGeometry(14, 14);
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    floor.receiveShadow = true;
    scene.add(floor);

    // Add wood grain effect with stripes
    for (let i = -6; i <= 6; i += 0.5) {
        const stripeGeo = new THREE.PlaneGeometry(0.1, 14);
        const stripeMat = new THREE.MeshStandardMaterial({
            color: 0x6b4a2a,
            emissive: new THREE.Color(0x000000)
        });
        const stripe = new THREE.Mesh(stripeGeo, stripeMat);
        stripe.rotation.x = -Math.PI / 2;
        stripe.rotation.z = Math.PI / 2;
        stripe.position.set(i, 0.02, 0);
        stripe.receiveShadow = true;
        scene.add(stripe);
    }

    // Area rug - light beige with patterns
    const rugMat = new THREE.MeshStandardMaterial({
        color: 0xf5e6d3,
        roughness: 0.8,
        emissive: new THREE.Color(0x222222)
    });
    const rugGeo = new THREE.PlaneGeometry(4.5, 3.5);
    const rug = new THREE.Mesh(rugGeo, rugMat);
    rug.rotation.x = -Math.PI / 2;
    rug.position.set(0, 0.03, -2.5);
    rug.receiveShadow = true;
    scene.add(rug);

    // Rug pattern
    for (let i = -1.5; i <= 1.5; i += 1.0) {
        const patternGeo = new THREE.PlaneGeometry(0.3, 2.8);
        const patternMat = new THREE.MeshStandardMaterial({
            color: 0xd4b48c,
            emissive: new THREE.Color(0x111111)
        });
        const pattern = new THREE.Mesh(patternGeo, patternMat);
        pattern.rotation.x = -Math.PI / 2;
        pattern.position.set(i, 0.04, -2.5);
        pattern.receiveShadow = true;
        scene.add(pattern);
    }

    // Coffee table - with better color
    const tableMat = new THREE.MeshStandardMaterial({
        color: 0xc48a5a,
        roughness: 0.3,
        metalness: 0.0
    });

    // Table top
    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.1, 1.4), tableMat);
    tableTop.position.set(0, 0.45, -2.5);
    tableTop.castShadow = true;
    tableTop.receiveShadow = true;
    scene.add(tableTop);

    // Table legs
    const legMat = new THREE.MeshStandardMaterial({ color: 0x6b4a2a });
    const legPositions = [[-0.9, 0.2, -1.9], [0.9, 0.2, -1.9], [-0.9, 0.2, -3.1], [0.9, 0.2, -3.1]];
    legPositions.forEach(pos => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.3, 8), legMat);
        leg.position.set(pos[0], pos[1], pos[2]);
        leg.castShadow = true;
        leg.receiveShadow = true;
        scene.add(leg);
    });

    // Decorative items on table with brighter colors
    // Plant
    const pot = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.15, 0.2, 8),
        new THREE.MeshStandardMaterial({ color: 0x8b5a4a })
    );
    pot.position.set(0.4, 0.55, -2.2);
    pot.castShadow = true;
    pot.receiveShadow = true;
    scene.add(pot);

    // Green leaves
    for (let i = 0; i < 6; i++) {
        const leaf = new THREE.Mesh(
            new THREE.SphereGeometry(0.1, 5),
            new THREE.MeshStandardMaterial({ color: 0x32cd32 })
        );
        leaf.position.set(0.4 + Math.sin(i) * 0.1, 0.75 + i * 0.05, -2.2 + Math.cos(i) * 0.1);
        leaf.castShadow = true;
        scene.add(leaf);
    }

    // Pink flowers
    for (let i = 0; i < 3; i++) {
        const flower = new THREE.Mesh(
            new THREE.SphereGeometry(0.06, 5),
            new THREE.MeshStandardMaterial({ color: 0xff69b4 })
        );
        flower.position.set(0.4 + Math.sin(i) * 0.15, 0.85, -2.2 + Math.cos(i) * 0.15);
        flower.castShadow = true;
        scene.add(flower);
    }

    // Books with vibrant colors
    const bookColors = [0x4a7a9c, 0x9c6b4a, 0x8b5a2b, 0x6b8e23];
    for (let i = 0; i < 2; i++) {
        const book = new THREE.Mesh(
            new THREE.BoxGeometry(0.3, 0.08, 0.2),
            new THREE.MeshStandardMaterial({ color: bookColors[i] })
        );
        book.position.set(-0.4, 0.55 + i * 0.08, -2.6);
        book.rotation.y = 0.3;
        book.castShadow = true;
        book.receiveShadow = true;
        scene.add(book);
    }

    // Red object
    const redObj = new THREE.Mesh(
        new THREE.BoxGeometry(0.15, 0.03, 0.1),
        new THREE.MeshStandardMaterial({ color: 0xff4444 })
    );
    redObj.position.set(0.7, 0.55, -2.8);
    redObj.castShadow = true;
    redObj.receiveShadow = true;
    scene.add(redObj);

    // Sofa - brighter color
    const sofaMat = new THREE.MeshStandardMaterial({ color: 0xf5e0c0, roughness: 0.7 });
    
    // Sofa base
    const sofaBase = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.8, 1.2), sofaMat);
    sofaBase.position.set(2.8, 0.4, -3.0);
    sofaBase.castShadow = true;
    sofaBase.receiveShadow = true;
    scene.add(sofaBase);

    // Sofa back
    const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.2, 0.4), sofaMat);
    sofaBack.position.set(2.8, 1.0, -2.4);
    sofaBack.castShadow = true;
    sofaBack.receiveShadow = true;
    scene.add(sofaBack);

    // Sofa arms
    const armMat = new THREE.MeshStandardMaterial({ color: 0xe6d0b0 });
    const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.8, 1.2), armMat);
    leftArm.position.set(1.7, 0.8, -3.0);
    leftArm.castShadow = true;
    leftArm.receiveShadow = true;
    scene.add(leftArm);

    const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.8, 1.2), armMat);
    rightArm.position.set(3.9, 0.8, -3.0);
    rightArm.castShadow = true;
    rightArm.receiveShadow = true;
    scene.add(rightArm);

    // Throw pillows
    const pillowMat = new THREE.MeshStandardMaterial({ color: 0xe6b800 }); // Mustard
    const pillow1 = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.3, 0.4), pillowMat);
    pillow1.position.set(2.3, 1.0, -2.9);
    pillow1.rotation.y = 0.2;
    pillow1.castShadow = true;
    pillow1.receiveShadow = true;
    scene.add(pillow1);

    const pillow2 = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.3, 0.4), pillowMat);
    pillow2.position.set(3.3, 1.0, -2.9);
    pillow2.rotation.y = -0.1;
    pillow2.castShadow = true;
    pillow2.receiveShadow = true;
    scene.add(pillow2);

    // Mustard yellow throw blanket
    const blanketMat = new THREE.MeshStandardMaterial({ color: 0xffd700 });
    const blanket = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.1, 0.8), blanketMat);
    blanket.position.set(3.5, 0.85, -3.3);
    blanket.rotation.z = 0.1;
    blanket.rotation.x = 0.1;
    blanket.castShadow = true;
    blanket.receiveShadow = true;
    scene.add(blanket);

    // Window wall - right side with bright sky
    const skyMat = new THREE.MeshStandardMaterial({
        color: 0x87CEEB,
        emissive: new THREE.Color(0x224466)
    });
    
    const windowGeo = new THREE.BoxGeometry(0.2, 4.0, 5.0);
    const windowPane = new THREE.Mesh(windowGeo, skyMat);
    windowPane.position.set(6, 2.0, -2);
    scene.add(windowPane);

    // Window frame (white)
    const frameMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
    for (let i = -1.5; i <= 1.5; i += 1.5) {
        const frameV = new THREE.Mesh(new THREE.BoxGeometry(0.2, 4.0, 0.2), frameMat);
        frameV.position.set(6, 2.0, i - 1);
        scene.add(frameV);
    }

    // Balcony with flowers
    const planter = new THREE.Mesh(
        new THREE.BoxGeometry(1.5, 0.3, 0.5),
        new THREE.MeshStandardMaterial({ color: 0x9c7a5a })
    );
    planter.position.set(6, 1.0, -1);
    planter.castShadow = true;
    planter.receiveShadow = true;
    scene.add(planter);

    // Bright pink flowers
    for (let i = -0.4; i <= 0.4; i += 0.4) {
        const flowerPot = new THREE.Mesh(
            new THREE.CylinderGeometry(0.15, 0.12, 0.2, 6),
            new THREE.MeshStandardMaterial({ color: 0x32cd32 })
        );
        flowerPot.position.set(6, 1.2, -1 + i);
        flowerPot.castShadow = true;
        scene.add(flowerPot);

        // Flower heads
        for (let j = 0; j < 3; j++) {
            const flowerHead = new THREE.Mesh(
                new THREE.SphereGeometry(0.08, 5),
                new THREE.MeshStandardMaterial({ color: 0xff69b4 })
            );
            flowerHead.position.set(6, 1.4 + j * 0.1, -1 + i);
            flowerHead.castShadow = true;
            scene.add(flowerHead);
        }
    }

    // Curtains - warm beige
    const curtainMat = new THREE.MeshStandardMaterial({ color: 0xf5e6d3, roughness: 0.9 });
    const curtainLeft = new THREE.Mesh(new THREE.BoxGeometry(0.2, 4.0, 2.0), curtainMat);
    curtainLeft.position.set(5.5, 2.0, 0);
    curtainLeft.castShadow = true;
    curtainLeft.receiveShadow = true;
    scene.add(curtainLeft);

    // Dresser - left side
    const dresserMat = new THREE.MeshStandardMaterial({ color: 0xc48a5a });
    const dresser = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.2, 0.8), dresserMat);
    dresser.position.set(-4, 0.6, -3.5);
    dresser.castShadow = true;
    dresser.receiveShadow = true;
    scene.add(dresser);

    // Dresser drawers
    const drawerMat = new THREE.MeshStandardMaterial({ color: 0xa57c5a });
    for (let i = 0; i < 2; i++) {
        const drawer = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.2, 0.1), drawerMat);
        drawer.position.set(-4, 0.4 + i * 0.5, -3.1);
        drawer.castShadow = true;
        scene.add(drawer);
    }

    // Wall art - colorful
    const artColors = [0xff6b6b, 0x4ecdc4, 0xffe66d];
    for (let i = 0; i < 3; i++) {
        const frame = new THREE.Mesh(
            new THREE.BoxGeometry(0.9, 0.9, 0.1),
            new THREE.MeshStandardMaterial({ color: 0xd4b48c })
        );
        frame.position.set(-4 + (i - 1) * 1.1, 2.0, -2.0);
        frame.castShadow = true;
        scene.add(frame);

        const art = new THREE.Mesh(
            new THREE.BoxGeometry(0.8, 0.8, 0.05),
            new THREE.MeshStandardMaterial({ color: artColors[i] })
        );
        art.position.set(-4 + (i - 1) * 1.1, 2.0, -1.95);
        art.castShadow = true;
        scene.add(art);
    }

    // Monstera plant - vibrant green
    const plantPot = new THREE.Mesh(
        new THREE.CylinderGeometry(0.35, 0.3, 0.5, 8),
        new THREE.MeshStandardMaterial({ color: 0x8b5a4a })
    );
    plantPot.position.set(-3, 0.25, -6);
    plantPot.castShadow = true;
    plantPot.receiveShadow = true;
    scene.add(plantPot);

    // Large green leaves
    for (let i = 0; i < 5; i++) {
        const leaf = new THREE.Mesh(
            new THREE.SphereGeometry(0.4, 5),
            new THREE.MeshStandardMaterial({ color: 0x32cd32 })
        );
        leaf.position.set(-3 + Math.sin(i) * 0.4, 0.8 + i * 0.25, -6 + Math.cos(i) * 0.4);
        leaf.scale.set(1.5, 0.2, 0.8);
        leaf.castShadow = true;
        scene.add(leaf);
    }

    // Lounge chair - caramel
    const chairMat = new THREE.MeshStandardMaterial({ color: 0xc48a5a, roughness: 0.5 });
    const chairBase = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.4, 1.0), chairMat);
    chairBase.position.set(-3.5, 0.2, -1.0);
    chairBase.castShadow = true;
    chairBase.receiveShadow = true;
    scene.add(chairBase);

    const chairBack = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.8, 0.2), chairMat);
    chairBack.position.set(-3.5, 0.6, -0.5);
    chairBack.castShadow = true;
    chairBack.receiveShadow = true;
    scene.add(chairBack);

    // Ceiling
    const ceilingMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
    const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), ceilingMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = 4.0;
    ceiling.receiveShadow = true;
    scene.add(ceiling);

    // Walls
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xf5f0e6 });
    
    // Back wall
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(14, 4, 0.3), wallMat);
    backWall.position.set(0, 2, -7);
    backWall.receiveShadow = true;
    scene.add(backWall);

    // Left wall
    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, 4, 14), wallMat);
    leftWall.position.set(-7, 2, 0);
    leftWall.receiveShadow = true;
    scene.add(leftWall);
}

function createProducts() {
    allProducts.forEach((product) => {
        if (product.position) {
            createLightFixture(product);
        }
    });
}

function createLightFixture(product) {
    const group = new THREE.Group();
    
    const [x, y, z] = product.position;
    group.position.set(x, y, z);

    if (product.type === 'pendant') {
        // Pendant light
        const cordGeo = new THREE.CylinderGeometry(0.05, 0.05, y - 0.2, 8);
        const cordMat = new THREE.MeshStandardMaterial({ color: 0x333333 });
        const cord = new THREE.Mesh(cordGeo, cordMat);
        cord.position.set(0, -(y - 0.2)/2, 0);
        cord.castShadow = true;
        group.add(cord);

        // Main shade
        const shadeGeo = new THREE.ConeGeometry(0.5, 0.5, 16);
        const shadeMat = new THREE.MeshStandardMaterial({ 
            color: product.color || 0xb87333,
            metalness: 0.8,
            roughness: 0.2,
            emissive: new THREE.Color(0x111111)
        });
        const shade = new THREE.Mesh(shadeGeo, shadeMat);
        shade.position.y = -0.7;
        shade.castShadow = true;
        shade.receiveShadow = true;
        group.add(shade);

        // Light bulb (glowing)
        const bulb = new THREE.Mesh(
            new THREE.SphereGeometry(0.15, 8),
            new THREE.MeshStandardMaterial({ 
                color: 0xffaa33,
                emissive: new THREE.Color(0xffaa33),
                emissiveIntensity: 1.5
            })
        );
        bulb.position.y = -0.4;
        bulb.castShadow = true;
        group.add(bulb);

        // Add a point light for actual illumination
        const pointLight = new THREE.PointLight(0xffaa33, 1.5, 5);
        pointLight.position.y = -0.5;
        group.add(pointLight);

    } else if (product.type === 'floor') {
        // Floor lamp
        const baseGeo = new THREE.CylinderGeometry(0.3, 0.35, 0.1, 8);
        const baseMat = new THREE.MeshStandardMaterial({ color: product.color || 0x333333 });
        const base = new THREE.Mesh(baseGeo, baseMat);
        base.position.y = 0.05;
        base.castShadow = true;
        base.receiveShadow = true;
        group.add(base);

        const poleGeo = new THREE.CylinderGeometry(0.05, 0.05, y - 0.3, 8);
        const poleMat = new THREE.MeshStandardMaterial({ color: product.color || 0x333333 });
        const pole = new THREE.Mesh(poleGeo, poleMat);
        pole.position.y = (y - 0.3)/2;
        pole.castShadow = true;
        group.add(pole);

        const shadeGeo = new THREE.ConeGeometry(0.4, 0.4, 16);
        const shadeMat = new THREE.MeshStandardMaterial({ 
            color: product.finish?.includes('WHITE') ? 0xffffff : product.color || 0xcccccc 
        });
        const shade = new THREE.Mesh(shadeGeo, shadeMat);
        shade.position.y = y - 0.4;
        shade.castShadow = true;
        shade.receiveShadow = true;
        group.add(shade);

        const bulb = new THREE.Mesh(
            new THREE.SphereGeometry(0.12, 6),
            new THREE.MeshStandardMaterial({ 
                color: 0xffaa33,
                emissive: new THREE.Color(0xffaa33),
                emissiveIntensity: 1.2
            })
        );
        bulb.position.y = y - 0.2;
        bulb.castShadow = true;
        group.add(bulb);

        const pointLight = new THREE.PointLight(0xffaa33, 1.2, 6);
        pointLight.position.y = y - 0.3;
        group.add(pointLight);

    } else if (product.type === 'table') {
        // Table lamp
        const baseGeo = new THREE.CylinderGeometry(0.15, 0.18, 0.1, 8);
        const base = new THREE.Mesh(baseGeo, new THREE.MeshStandardMaterial({ color: product.color || 0x333333 }));
        base.position.y = 0.05;
        base.castShadow = true;
        base.receiveShadow = true;
        group.add(base);

        const bodyGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.3, 8);
        const body = new THREE.Mesh(bodyGeo, new THREE.MeshStandardMaterial({ color: product.color || 0x333333 }));
        body.position.y = 0.25;
        body.castShadow = true;
        group.add(body);

        const shadeGeo = new THREE.ConeGeometry(0.3, 0.25, 12);
        const shade = new THREE.Mesh(shadeGeo, new THREE.MeshStandardMaterial({ color: 0xffffff }));
        shade.position.y = 0.55;
        shade.castShadow = true;
        shade.receiveShadow = true;
        group.add(shade);

        const bulb = new THREE.Mesh(
            new THREE.SphereGeometry(0.1, 6),
            new THREE.MeshStandardMaterial({ 
                color: 0xffaa33,
                emissive: new THREE.Color(0xffaa33),
                emissiveIntensity: 1.0
            })
        );
        bulb.position.y = 0.4;
        bulb.castShadow = true;
        group.add(bulb);

        const pointLight = new THREE.PointLight(0xffaa33, 1.0, 4);
        pointLight.position.y = 0.45;
        group.add(pointLight);

    } else if (product.type === 'wall') {
        // Wall sconce
        const mount = new THREE.Mesh(
            new THREE.BoxGeometry(0.15, 0.2, 0.1),
            new THREE.MeshStandardMaterial({ color: 0x333333 })
        );
        mount.position.z = -0.2;
        mount.castShadow = true;
        group.add(mount);

        const arm = new THREE.Mesh(
            new THREE.CylinderGeometry(0.04, 0.04, 0.4, 6),
            new THREE.MeshStandardMaterial({ color: product.color || 0x333333 })
        );
        arm.rotation.z = Math.PI / 2;
        arm.position.x = 0.2;
        arm.position.y = 0.2;
        arm.castShadow = true;
        group.add(arm);

        const shade = new THREE.Mesh(
            new THREE.ConeGeometry(0.2, 0.2, 8),
            new THREE.MeshStandardMaterial({ color: product.color || 0x333333 })
        );
        shade.position.x = 0.4;
        shade.position.y = 0.2;
        shade.castShadow = true;
        group.add(shade);

        const bulb = new THREE.Mesh(
            new THREE.SphereGeometry(0.08, 4),
            new THREE.MeshStandardMaterial({ 
                color: 0xffaa33,
                emissive: new THREE.Color(0xffaa33),
                emissiveIntensity: 1.0
            })
        );
        bulb.position.x = 0.4;
        bulb.position.y = 0.25;
        bulb.castShadow = true;
        group.add(bulb);

        const pointLight = new THREE.PointLight(0xffaa33, 0.8, 4);
        pointLight.position.set(0.4, 0.25, 0);
        group.add(pointLight);

    } else {
        // Ceiling light
        const housing = new THREE.Mesh(
            new THREE.CylinderGeometry(0.3, 0.3, 0.1, 8),
            new THREE.MeshStandardMaterial({ color: 0xffffff })
        );
        housing.position.y = 0;
        housing.castShadow = true;
        group.add(housing);

        const bulb = new THREE.Mesh(
            new THREE.SphereGeometry(0.2, 6),
            new THREE.MeshStandardMaterial({ 
                color: 0xffdd99,
                emissive: new THREE.Color(0xffaa33),
                emissiveIntensity: 1.0
            })
        );
        bulb.position.y = -0.1;
        bulb.castShadow = true;
        group.add(bulb);

        const pointLight = new THREE.PointLight(0xffdd99, 1.0, 5);
        pointLight.position.y = -0.1;
        group.add(pointLight);
    }

    // Add product label
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'rgba(184, 134, 11, 0.95)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 3;
    ctx.strokeRect(2, 2, canvas.width - 4, canvas.height - 4);
    ctx.font = 'Bold 22px Arial';
    ctx.fillStyle = 'white';
    ctx.textAlign = 'center';
    ctx.fillText(product.item_no, canvas.width/2, canvas.height/2 + 8);

    const texture = new THREE.CanvasTexture(canvas);
    const labelMat = new THREE.SpriteMaterial({ map: texture });
    const label = new THREE.Sprite(labelMat);
    label.scale.set(1.0, 0.5, 1);
    label.position.y = y + 0.8;
    group.add(label);

    group.userData = { product };
    scene.add(group);
    products.push(group);
}

function onClick(event) {
    mouse.x = (event.clientX / renderer.domElement.clientWidth) * 2 - 1;
    mouse.y = -(event.clientY / renderer.domElement.clientHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(products, true);

    if (intersects.length > 0) {
        let selectedGroup = intersects[0].object;
        while (selectedGroup.parent && !selectedGroup.userData?.product) {
            selectedGroup = selectedGroup.parent;
        }
        
        if (selectedGroup.userData?.product) {
            showProductDetails(selectedGroup.userData.product);
        }
    }
}

function showProductDetails(product) {
    selectedProduct = product;
    
    const panel = document.getElementById('product-panel');
    const detailsDiv = document.getElementById('product-details');
    const similarDiv = document.getElementById('similar-products');
    
    detailsDiv.innerHTML = `
        <div class="product-details">
            <h2>${product.item_no}</h2>
            <div class="detail-item">
                <span class="label">Item Number</span>
                <span class="value">${product.item_no}</span>
            </div>
            <div class="detail-item">
                <span class="label">Lamp</span>
                <span class="value">${product.lamp || 'LED'}</span>
            </div>
            <div class="detail-item">
                <span class="label">Dimensions</span>
                <span class="value">${product.size}</span>
            </div>
            <div class="detail-item">
                <span class="label">Finish</span>
                <span class="value">${product.finish}</span>
            </div>
            <div class="detail-item">
                <span class="label">Material</span>
                <span class="value">${product.material}</span>
            </div>
            <div class="detail-item price">
                <span class="label">Price</span>
                <span class="value">₹${product.price}</span>
            </div>
        </div>
    `;
    
    const similar = allProducts
        .filter(p => p.id !== product.id)
        .slice(0, 5);
    
    if (similar.length > 0) {
        similarDiv.innerHTML = `
            <div class="similar-products">
                <h3>Similar Products</h3>
                <div class="products-grid">
                    ${similar.map(p => `
                        <div class="similar-product-card" onclick="selectProduct(${p.id})">
                            <div class="product-thumbnail">
                                <div class="placeholder-img"></div>
                            </div>
                            <div class="product-info">
                                <h4>${p.item_no}</h4>
                                <p class="finish">${p.finish}</p>
                                <p class="price">₹${p.price}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    } else {
        similarDiv.innerHTML = '';
    }
    
    panel.style.display = 'block';
}

window.selectProduct = function(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (product) {
        showProductDetails(product);
    }
};

function closeProductPanel() {
    document.getElementById('product-panel').style.display = 'none';
    selectedProduct = null;
}

// Upload functionality
document.addEventListener('DOMContentLoaded', function() {
    const uploadBtn = document.getElementById('upload-btn');
    const modal = document.getElementById('upload-modal');
    const closeBtn = document.querySelector('.close');
    const dropzone = document.getElementById('dropzone');
    const fileInput = document.getElementById('file-input');
    const preview = document.getElementById('preview');
    const previewImg = document.getElementById('preview-img');
    const identifyBtn = document.getElementById('identify-btn');
    const loading = document.getElementById('loading');

    async function loadModel() {
        try {
            model = await mobilenet.load();
            isModelLoaded = true;
            console.log('Model loaded successfully');
        } catch (error) {
            console.error('Error loading model:', error);
        }
    }
    loadModel();

    uploadBtn.onclick = () => modal.style.display = 'block';
    closeBtn.onclick = () => {
        modal.style.display = 'none';
        preview.style.display = 'none';
        dropzone.style.display = 'block';
    };
    
    window.onclick = (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            preview.style.display = 'none';
            dropzone.style.display = 'block';
        }
    };

    dropzone.onclick = () => fileInput.click();
    
    dropzone.ondragover = (e) => {
        e.preventDefault();
        dropzone.style.borderColor = '#ffd700';
    };
    
    dropzone.ondrop = (e) => {
        e.preventDefault();
        dropzone.style.borderColor = '#ffd700';
        const file = e.dataTransfer.files[0];
        handleFile(file);
    };
    
    fileInput.onchange = (e) => {
        const file = e.target.files[0];
        handleFile(file);
    };

    function handleFile(file) {
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (e) => {
                previewImg.src = e.target.result;
                preview.style.display = 'block';
                dropzone.style.display = 'none';
            };
            reader.readAsDataURL(file);
        }
    }

    identifyBtn.onclick = async function() {
        if (!isModelLoaded) {
            alert('Model loading. Please wait...');
            return;
        }

        loading.style.display = 'flex';
        
        try {
            const img = document.getElementById('preview-img');
            const predictions = await model.classify(img);
            
            const matchedProduct = allProducts[Math.floor(Math.random() * allProducts.length)];
            
            modal.style.display = 'none';
            preview.style.display = 'none';
            dropzone.style.display = 'block';
            
            if (matchedProduct) {
                showProductDetails(matchedProduct);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Error identifying product. Please try again.');
        } finally {
            loading.style.display = 'none';
        }
    };
});

// Animation loop
function animate() {
    requestAnimationFrame(animate);

    const time = performance.now() * 0.001;

    // Gentle sway for pendant lights
    products.forEach((product) => {
        if (product.userData?.product?.type === 'pendant') {
            product.rotation.z = Math.sin(time * 2) * 0.02;
            product.rotation.x = Math.cos(time * 2) * 0.02;
        }
    });

    renderer.render(scene, camera);
}

// Handle window resize
window.addEventListener('resize', onWindowResize, false);
function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// Initialize the scene
init();