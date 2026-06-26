"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";

const DataStream = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        // --- CONFIGURATION ---
        const params = {
            colorBg: 0x000000, // Explicit hex for three
            colorLine: 0xcccccc, // Off-white/Light Gray
            colorSignal: 0x22D3EE,
            colorSignal2: 0x22D3EE,
            colorSignal3: 0x22D3EE,

            lineCount: 40,
            spreadHeight: 15, // Reduced vertical spread
            spreadDepth: 0,
            curveLength: 50,
            straightLength: 100,
            curvePower: 0.8,
            waveSpeed: 2.5,
            waveHeight: 0.15,
            lineOpacity: 0.4, // Increased opacity
            signalCount: 94,
            speedGlobal: 0.35,
            trailLength: 3,
            bloomStrength: 1.0, // Reduced bloom
            bloomRadius: 0.5,

            // Positioning
            positionX: 0, // Centered geometry (Neck at center) 
            positionY: 0
        };

        // Center calculation from original script
        // positionX = (curveLength - straightLength) / 2 = (50 - 100) / 2 = -25
        // We'll trust the logic or adjust visually.

        const CONSTANTS = { segmentCount: 150 };

        // --- SCENE SETUP ---
        const scene = new THREE.Scene();
        // Transparent background to blend with site?
        // User code had background color. Swapping to transparent to overlay particles?
        // User css said background-color: #080808.
        // We'll keep it transparent to mix with existing BG logic.
        // scene.background = new THREE.Color(params.colorBg); 

        const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 1, 1000);
        camera.position.set(0, 0, 90);
        camera.lookAt(0, 0, 0);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setClearColor(0x000000, 0); // Transparent background
        containerRef.current.appendChild(renderer.domElement);

        const contentGroup = new THREE.Group();
        contentGroup.position.set(params.positionX, params.positionY, 0);
        scene.add(contentGroup);

        // --- POST-PROCESSING ---
        const renderScene = new RenderPass(scene, camera);
        const bloomPass = new UnrealBloomPass(
            new THREE.Vector2(window.innerWidth, window.innerHeight),
            1.5, 0.4, 0.85
        );
        bloomPass.threshold = 0;
        bloomPass.strength = params.bloomStrength;
        bloomPass.radius = params.bloomRadius;

        const composer = new EffectComposer(renderer);
        composer.addPass(renderScene);
        composer.addPass(bloomPass);

        // --- HELPERS ---
        function getPathPoint(t: number, lineIndex: number, time: number) {
            const totalLen = params.curveLength + params.straightLength;
            const currentX = -params.curveLength + t * totalLen;

            let y = 0;
            let z = 0;
            const spreadFactor = (lineIndex / params.lineCount - 0.5) * 2;

            if (currentX < 0) {
                const ratio = (currentX + params.curveLength) / params.curveLength;
                let shapeFactor = (Math.cos(ratio * Math.PI) + 1) / 2;
                shapeFactor = Math.pow(shapeFactor, params.curvePower);

                y = spreadFactor * params.spreadHeight * shapeFactor;
                z = spreadFactor * params.spreadDepth * shapeFactor;

                const waveFactor = shapeFactor;
                const wave = Math.sin(time * params.waveSpeed + currentX * 0.1 + lineIndex) * params.waveHeight * waveFactor;
                y += wave;
            }

            return new THREE.Vector3(currentX, y, z);
        }

        const bgMaterial = new THREE.LineBasicMaterial({
            color: params.colorLine,
            transparent: true,
            opacity: params.lineOpacity,
            depthWrite: false
        });

        const signalMaterial = new THREE.LineBasicMaterial({
            vertexColors: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            depthTest: false,
            transparent: true
        });

        const signalColorObj1 = new THREE.Color(params.colorSignal);

        let backgroundLines: THREE.Line[] = [];
        let signals: any[] = [];

        function createLines() {
            for (let i = 0; i < params.lineCount; i++) {
                const geometry = new THREE.BufferGeometry();
                const positions = new Float32Array(CONSTANTS.segmentCount * 3);
                geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
                const line = new THREE.Line(geometry, bgMaterial);
                line.userData = { id: i };
                contentGroup.add(line);
                backgroundLines.push(line);
            }
        }

        function createSignals() {
            for (let i = 0; i < params.signalCount; i++) {
                const maxTrail = 150;
                const geometry = new THREE.BufferGeometry();
                const positions = new Float32Array(maxTrail * 3);
                const colors = new Float32Array(maxTrail * 3);
                geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
                geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

                const mesh = new THREE.Line(geometry, signalMaterial);
                mesh.frustumCulled = false;
                contentGroup.add(mesh);

                signals.push({
                    mesh,
                    laneIndex: Math.floor(Math.random() * params.lineCount),
                    speed: 0.2 + Math.random() * 0.5,
                    progress: Math.random(),
                    history: [] as THREE.Vector3[],
                    assignedColor: signalColorObj1
                });
            }
        }

        createLines();
        createSignals();

        // --- LOOP ---
        const clock = new THREE.Clock();
        let frameId: number;

        const animate = () => {
            frameId = requestAnimationFrame(animate);
            const time = clock.getElapsedTime();

            // Update Lines
            backgroundLines.forEach(line => {
                const positions = line.geometry.attributes.position.array as Float32Array;
                const lineId = line.userData.id;
                for (let j = 0; j < CONSTANTS.segmentCount; j++) {
                    const t = j / (CONSTANTS.segmentCount - 1);
                    const vec = getPathPoint(t, lineId, time);
                    positions[j * 3] = vec.x;
                    positions[j * 3 + 1] = vec.y;
                    positions[j * 3 + 2] = vec.z;
                }
                line.geometry.attributes.position.needsUpdate = true;
            });

            // Update Signals
            signals.forEach((sig) => {
                sig.progress += sig.speed * 0.005 * params.speedGlobal;
                if (sig.progress > 1.0) {
                    sig.progress = 0;
                    sig.laneIndex = Math.floor(Math.random() * params.lineCount);
                    sig.history = [];
                }

                const pos = getPathPoint(sig.progress, sig.laneIndex, time);
                sig.history.push(pos.clone());
                if (sig.history.length > params.trailLength + 1) sig.history.shift();

                const positions = sig.mesh.geometry.attributes.position.array as Float32Array;
                const colors = sig.mesh.geometry.attributes.color.array as Float32Array;
                const drawCount = Math.max(1, params.trailLength);

                for (let i = 0; i < drawCount; i++) {
                    let index = sig.history.length - 1 - i;
                    if (index < 0) index = 0;
                    const p = sig.history[index] || new THREE.Vector3();

                    positions[i * 3] = p.x;
                    positions[i * 3 + 1] = p.y;
                    positions[i * 3 + 2] = p.z;

                    let alpha = params.trailLength > 0 ? Math.max(0, 1 - i / params.trailLength) : 1;
                    colors[i * 3] = sig.assignedColor.r * alpha;
                    colors[i * 3 + 1] = sig.assignedColor.g * alpha;
                    colors[i * 3 + 2] = sig.assignedColor.b * alpha;
                }
                sig.mesh.geometry.setDrawRange(0, drawCount);
                sig.mesh.geometry.attributes.position.needsUpdate = true;
                sig.mesh.geometry.attributes.color.needsUpdate = true;
            });

            // composer.render();
            renderer.render(scene, camera);
        };
        animate();

        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
            composer.setSize(window.innerWidth, window.innerHeight);
            bloomPass.resolution.set(window.innerWidth, window.innerHeight);
        };
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(frameId);
            containerRef.current?.removeChild(renderer.domElement);
            renderer.dispose();
            composer.dispose();
        };
    }, []);

    return <div ref={containerRef} className="absolute inset-0 z-0 pointer-events-none" />;
};

export default DataStream;
