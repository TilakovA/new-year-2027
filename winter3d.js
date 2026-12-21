
/* =========================================
   NEW YEAR 2027
   MAGICAL WINTER WORLD — THREE.JS
========================================= */

import * as THREE from
    "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

// =========================================
// 1. BASIC SETUP
// =========================================

const canvas = document.getElementById("winter3D");

if (!canvas) {
    throw new Error("Winter 3D canvas not found.");
}

const scene = new THREE.Scene();

scene.background = null;
scene.fog = new THREE.FogExp2(0x102947, 0.012);

const camera = new THREE.PerspectiveCamera(
    55,
    window.innerWidth / window.innerHeight,
    0.1,
    300
);

camera.position.set(0, 8, 27);
camera.lookAt(0, 4, 0);

const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: window.innerWidth > 600
});

renderer.setPixelRatio(
    Math.min(window.devicePixelRatio || 1, 1.5)
);

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

renderer.outputColorSpace = THREE.SRGBColorSpace;

// =========================================
// 2. LIGHTING
// =========================================

scene.add(
    new THREE.AmbientLight(0x9dbfff, 1.5)
);

const moonLight = new THREE.DirectionalLight(
    0xb7dfff,
    2
);

moonLight.position.set(-10, 20, 10);
scene.add(moonLight);

const villageLight = new THREE.PointLight(
    0x7c9fff,
    35,
    55
);

villageLight.position.set(0, 7, -12);
scene.add(villageLight);

// =========================================
// 3. MOON
// =========================================

const moonGroup = new THREE.Group();

const moon = new THREE.Mesh(
    new THREE.SphereGeometry(2.1, 32, 32),
    new THREE.MeshBasicMaterial({
        color: 0xeaf6ff
    })
);

moonGroup.add(moon);

const moonGlow = new THREE.Mesh(
    new THREE.SphereGeometry(2.8, 32, 32),
    new THREE.MeshBasicMaterial({
        color: 0x9bdcff,
        transparent: true,
        opacity: 0.09,
        side: THREE.BackSide,
        depthWrite: false
    })
);

moonGroup.add(moonGlow);

moonGroup.position.set(13, 14, -24);
scene.add(moonGroup);

// =========================================
// 4. STAR FIELD
// =========================================

const starCount = 650;
const starPositions = new Float32Array(starCount * 3);

for (let i = 0; i < starCount; i++) {
    starPositions[i * 3] =
        (Math.random() - 0.5) * 100;

    starPositions[i * 3 + 1] =
        Math.random() * 35 + 5;

    starPositions[i * 3 + 2] =
        -Math.random() * 65 - 5;
}

const starGeometry = new THREE.BufferGeometry();

starGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(starPositions, 3)
);

const stars = new THREE.Points(
    starGeometry,
    new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.16,
        transparent: true,
        opacity: 0.85,
        sizeAttenuation: true
    })
);

scene.add(stars);

// =========================================
// 5. SNOWY GROUND
// =========================================

const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 150),
    new THREE.MeshStandardMaterial({
        color: 0xd9edff,
        roughness: 0.95,
        metalness: 0
    })
);

ground.rotation.x = -Math.PI / 2;
ground.position.set(0, -0.3, -30);

scene.add(ground);

// Snow hills
function createHill(x, z, sx, sy, sz) {
    const hill = new THREE.Mesh(
        new THREE.SphereGeometry(1, 24, 16),
        new THREE.MeshStandardMaterial({
            color: 0xc5e1fa,
            roughness: 1
        })
    );

    hill.position.set(x, -0.3, z);
    hill.scale.set(sx, sy, sz);

    scene.add(hill);
}

createHill(-18, -12, 15, 2.2, 9);
createHill(18, -18, 17, 2.5, 10);
createHill(0, -38, 30, 3, 12);

// =========================================
// 6. PINE TREES
// =========================================

const treeGroup = new THREE.Group();

const trunkMaterial = new THREE.MeshStandardMaterial({
    color: 0x493b39,
    roughness: 1
});

const pineMaterials = [
    new THREE.MeshStandardMaterial({
        color: 0x174c50,
        roughness: 0.9
    }),
    new THREE.MeshStandardMaterial({
        color: 0x1c5d61,
        roughness: 0.9
    }),
    new THREE.MeshStandardMaterial({
        color: 0x286b70,
        roughness: 0.9
    })
];

function createTree(x, z, scale = 1) {
    const tree = new THREE.Group();

    const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.25, 1.5, 7),
        trunkMaterial
    );

    trunk.position.y = 0.7;
    tree.add(trunk);

    for (let i = 0; i < 3; i++) {
        const cone = new THREE.Mesh(
            new THREE.ConeGeometry(
                1.25 - i * 0.16,
                2.7 - i * 0.3,
                8
            ),
            pineMaterials[i]
        );

        cone.position.y = 1.8 + i * 1.05;
        tree.add(cone);

        // Snow on each branch
        const snow = new THREE.Mesh(
            new THREE.ConeGeometry(
                1.27 - i * 0.16,
                2.68 - i * 0.3,
                8
            ),
            new THREE.MeshStandardMaterial({
                color: 0xe9f6ff,
                roughness: 1
            })
        );

        snow.position.y = cone.position.y + 0.12;
        snow.scale.set(1, 0.95, 1);
        tree.add(snow);
    }

    tree.position.set(x, 0, z);
    tree.scale.setScalar(scale);

    treeGroup.add(tree);
}

// Trees on both sides
for (let i = 0; i < 9; i++) {
    const z = -5 - i * 4;
    const scale = 0.65 + Math.random() * 0.65;

    createTree(-12 - Math.random() * 8, z, scale);
    createTree(12 + Math.random() * 8, z, scale);
}

// Smaller foreground trees
for (let i = 0; i < 5; i++) {
    createTree(
        -18 + Math.random() * 36,
        -8 - Math.random() * 8,
        0.45 + Math.random() * 0.35
    );
}

scene.add(treeGroup);

// =========================================
// 7. WINTER VILLAGE
// =========================================

const houseGroup = new THREE.Group();

const houseColors = [
    0x304b6c,
    0x405773,
    0x293c58
];

function createHouse(x, z, scale = 1) {
    const house = new THREE.Group();

    const wallMaterial = new THREE.MeshStandardMaterial({
        color: houseColors[
            Math.floor(Math.random() * houseColors.length)
        ],
        roughness: 0.9
    });

    const walls = new THREE.Mesh(
        new THREE.BoxGeometry(3, 2.5, 2.5),
        wallMaterial
    );

    walls.position.y = 1.25;
    house.add(walls);

    const roof = new THREE.Mesh(
        new THREE.ConeGeometry(2.5, 2, 4),
        new THREE.MeshStandardMaterial({
            color: 0xeaf5ff,
            roughness: 1
        })
    );

    roof.position.y = 3.35;
    roof.rotation.y = Math.PI / 4;
    house.add(roof);

    // Warm glowing windows
    const windowMaterial = new THREE.MeshBasicMaterial({
        color: 0xffd88a
    });

    for (let side of [-0.8, 0.8]) {
        const windowMesh = new THREE.Mesh(
            new THREE.PlaneGeometry(0.48, 0.65),
            windowMaterial
        );

        windowMesh.position.set(side, 1.55, 1.26);
        house.add(windowMesh);
    }

    house.position.set(x, 0, z);
    house.scale.setScalar(scale);

    houseGroup.add(house);
}

createHouse(-7, -24, 1.1);
createHouse(7, -30, 1.25);
createHouse(-2, -40, 0.85);
createHouse(13, -46, 0.9);

scene.add(houseGroup);

// =========================================
// 8. AURORA BOREALIS
// =========================================

const auroraGroup = new THREE.Group();

function createAurora(color, offset, height) {
    const points = [];

    for (let i = 0; i <= 40; i++) {
        const x = -32 + i * 1.6;

        const y =
            height +
            Math.sin(i * 0.25 + offset) * 2.3 +
            Math.cos(i * 0.12) * 1.4;

        points.push(
            new THREE.Vector3(x, y, -42)
        );
    }

    const curve = new THREE.CatmullRomCurve3(points);

    const geometry = new THREE.TubeGeometry(
        curve,
        100,
        0.55,
        8,
        false
    );

    const material = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.25,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const ribbon = new THREE.Mesh(geometry, material);

    auroraGroup.add(ribbon);

    return ribbon;
}

const aurora1 = createAurora(0x38ffce, 0, 18);
const aurora2 = createAurora(0x7085ff, 2, 20);
const aurora3 = createAurora(0xb37cff, 4, 22);

scene.add(auroraGroup);

// =========================================
// 9. 3D SNOW PARTICLES
// =========================================

const snowCount =
    window.innerWidth < 600 ? 700 : 1300;

const snowPositions = new Float32Array(snowCount * 3);
const snowSpeeds = new Float32Array(snowCount);

for (let i = 0; i < snowCount; i++) {
    snowPositions[i * 3] =
        (Math.random() - 0.5) * 70;

    snowPositions[i * 3 + 1] =
        Math.random() * 35;

    snowPositions[i * 3 + 2] =
        (Math.random() - 0.5) * 65 - 10;

    snowSpeeds[i] =
        0.025 + Math.random() * 0.055;
}

const snowGeometry = new THREE.BufferGeometry();

snowGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(snowPositions, 3)
);

const snowParticles = new THREE.Points(
    snowGeometry,
    new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.16,
        transparent: true,
        opacity: 0.85,
        sizeAttenuation: true
    })
);

scene.add(snowParticles);

// =========================================
// 10. CAMERA INTERACTION
// =========================================

let pointerX = 0;
let pointerY = 0;

window.addEventListener("pointermove", (event) => {
    pointerX =
        (event.clientX / window.innerWidth - 0.5) * 0.7;

    pointerY =
        (event.clientY / window.innerHeight - 0.5) * 0.3;
});

// =========================================
// 11. ANIMATION LOOP
// =========================================

const clock = new THREE.Clock();
let hasShownScene = false;

function animate() {
    requestAnimationFrame(animate);

    const elapsed = clock.getElapsedTime();

    // Snow movement
    const positions =
        snowGeometry.attributes.position.array;

    for (let i = 0; i < snowCount; i++) {
        const index = i * 3;

        positions[index + 1] -= snowSpeeds[i];
        positions[index] += Math.sin(elapsed + i) * 0.003;

        if (positions[index + 1] < -2) {
            positions[index + 1] = 30;
            positions[index] =
                (Math.random() - 0.5) * 70;
        }
    }

    snowGeometry.attributes.position.needsUpdate = true;

    // Gentle aurora movement
    auroraGroup.position.y =
        Math.sin(elapsed * 0.25) * 0.25;

    aurora1.material.opacity =
        0.2 + Math.sin(elapsed * 0.6) * 0.08;

    aurora2.material.opacity =
        0.2 + Math.sin(elapsed * 0.7 + 1) * 0.08;

    aurora3.material.opacity =
        0.15 + Math.sin(elapsed * 0.5 + 2) * 0.08;

    // Gentle camera movement
    camera.position.x +=
        (pointerX * 2 - camera.position.x * 0.015) * 0.015;

    camera.position.y +=
        (8 - pointerY * 2 - camera.position.y) * 0.008;

    camera.lookAt(0, 4, -5);

    stars.rotation.y = Math.sin(elapsed * 0.04) * 0.025;

    renderer.render(scene, camera);

    if (!hasShownScene) {
        document.body.classList.add("winter-3d-ready");
        hasShownScene = true;
    }
}

animate();

// =========================================
// 12. RESPONSIVE RESIZE
// =========================================

window.addEventListener("resize", () => {
    camera.aspect =
        window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, 1.5)
    );
});

// =========================================
// 13. CLEANUP
// =========================================

window.addEventListener("pagehide", () => {
    renderer.setAnimationLoop(null);
    renderer.dispose();
});

console.log("❄ Magical Winter 3D World loaded!");
