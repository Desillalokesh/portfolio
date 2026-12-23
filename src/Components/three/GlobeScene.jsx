import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
    AdditiveBlending,
    BackSide,
    BufferGeometry,
    Color,
    Float32BufferAttribute,
    MathUtils,
    QuadraticBezierCurve3,
    Vector3,
} from "three";
import { makeDotTexture } from "./textures";

const RADIUS = 2;
const ARC_COUNT = 8;

// Evenly spread points on a sphere surface (Fibonacci lattice).
function surfacePoints(count, radius) {
    const positions = new Float32Array(count * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i += 1) {
        const y = 1 - (i / (count - 1)) * 2;
        const ring = Math.sqrt(1 - y * y);
        positions[i * 3] = Math.cos(golden * i) * ring * radius;
        positions[i * 3 + 1] = y * radius;
        positions[i * 3 + 2] = Math.sin(golden * i) * ring * radius;
    }
    return positions;
}

// Latitude and longitude circles as line segments.
function gridLines(radius) {
    const vertices = [];
    const steps = 96;
    const addCircle = (point) => {
        for (let i = 0; i < steps; i += 1) {
            vertices.push(...point(i / steps), ...point((i + 1) / steps));
        }
    };
    for (let lat = -60; lat <= 60; lat += 30) {
        const phi = MathUtils.degToRad(lat);
        addCircle((t) => [Math.cos(t * Math.PI * 2) * Math.cos(phi) * radius, Math.sin(phi) * radius, Math.sin(t * Math.PI * 2) * Math.cos(phi) * radius]);
    }
    for (let lon = 0; lon < 180; lon += 30) {
        const theta = MathUtils.degToRad(lon);
        addCircle((t) => {
            const a = t * Math.PI * 2;
            return [Math.cos(a) * Math.cos(theta) * radius, Math.sin(a) * radius, Math.cos(a) * Math.sin(theta) * radius];
        });
    }
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new Float32BufferAttribute(vertices, 3));
    return geometry;
}

function randomSurfacePoint(radius) {
    return new Vector3().randomDirection().multiplyScalar(radius);
}

// Arcs between random places, lifted above the surface.
function makeArcs() {
    return Array.from({ length: ARC_COUNT }, () => {
        const from = randomSurfacePoint(RADIUS);
        const to = randomSurfacePoint(RADIUS);
        const mid = from.clone().add(to).multiplyScalar(0.5).setLength(RADIUS * (1.2 + from.distanceTo(to) * 0.1));
        const points = new QuadraticBezierCurve3(from, mid, to).getPoints(64);
        return { points, geometry: new BufferGeometry().setFromPoints(points), offset: Math.random() };
    });
}

const atmosphereShader = {
    uniforms: { glowColor: { value: new Color("#a855f7") } },
    vertexShader: `
        varying vec3 vNormal;
        void main() {
            vNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
    `,
    fragmentShader: `
        uniform vec3 glowColor;
        varying vec3 vNormal;
        void main() {
            float intensity = pow(0.62 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0);
            gl_FragColor = vec4(glowColor, 1.0) * intensity * 0.7;
        }
    `,
};

// Drag to spin the globe; it keeps turning slowly on its own.
function useDragRotation() {
    const { gl } = useThree();
    const state = useRef({ dragging: false, lastX: 0, lastY: 0, velocityY: 0.12, rotateX: 0 });

    useEffect(() => {
        const element = gl.domElement;
        const down = (event) => {
            state.current.dragging = true;
            state.current.lastX = event.clientX;
            state.current.lastY = event.clientY;
            element.setPointerCapture(event.pointerId);
            element.style.cursor = "grabbing";
        };
        const move = (event) => {
            if (!state.current.dragging) return;
            state.current.velocityY = (event.clientX - state.current.lastX) * 0.6;
            state.current.rotateX = MathUtils.clamp(state.current.rotateX + (event.clientY - state.current.lastY) * 0.004, -0.6, 0.6);
            state.current.lastX = event.clientX;
            state.current.lastY = event.clientY;
        };
        const up = () => {
            state.current.dragging = false;
            element.style.cursor = "grab";
        };
        element.style.cursor = "grab";
        element.addEventListener("pointerdown", down);
        element.addEventListener("pointermove", move);
        element.addEventListener("pointerup", up);
        element.addEventListener("pointercancel", up);
        return () => {
            element.removeEventListener("pointerdown", down);
            element.removeEventListener("pointermove", move);
            element.removeEventListener("pointerup", up);
            element.removeEventListener("pointercancel", up);
        };
    }, [gl]);

    return state;
}

const Globe = () => {
    const group = useRef(null);
    const comets = useRef(null);
    const drag = useDragRotation();

    const dot = useMemo(() => makeDotTexture(), []);
    const dots = useMemo(() => surfacePoints(1400, RADIUS), []);
    const grid = useMemo(() => gridLines(RADIUS * 1.002), []);
    const arcs = useMemo(() => makeArcs(), []);
    const cometPositions = useMemo(() => new Float32Array(ARC_COUNT * 3), []);

    useEffect(
        () => () => {
            dot.dispose();
            grid.dispose();
            arcs.forEach((arc) => arc.geometry.dispose());
        },
        [dot, grid, arcs],
    );

    useFrame(({ clock }, delta) => {
        const spin = drag.current;
        if (!spin.dragging) spin.velocityY = MathUtils.lerp(spin.velocityY, 0.12, 0.02);
        group.current.rotation.y += delta * spin.velocityY;
        group.current.rotation.x = MathUtils.lerp(group.current.rotation.x, 0.35 + spin.rotateX, 0.08);

        // Move one bright point along each arc.
        arcs.forEach((arc, index) => {
            const progress = (clock.elapsedTime * 0.25 + arc.offset) % 1;
            const point = arc.points[Math.floor(progress * (arc.points.length - 1))];
            cometPositions.set([point.x, point.y, point.z], index * 3);
        });
        comets.current.geometry.attributes.position.needsUpdate = true;
    });

    return (
        <>
            <mesh scale={1.12}>
                <sphereGeometry args={[RADIUS, 48, 48]} />
                <shaderMaterial args={[atmosphereShader]} side={BackSide} blending={AdditiveBlending} transparent depthWrite={false} />
            </mesh>
            <group ref={group}>
                <mesh>
                    <sphereGeometry args={[RADIUS * 0.985, 48, 48]} />
                    <meshBasicMaterial color="#0c1730" />
                </mesh>
                <lineSegments geometry={grid}>
                    <lineBasicMaterial color="#a855f7" transparent opacity={0.3} />
                </lineSegments>
                <points>
                    <bufferGeometry>
                        <bufferAttribute attach="attributes-position" array={dots} count={dots.length / 3} itemSize={3} />
                    </bufferGeometry>
                    <pointsMaterial map={dot} color="#67e8f9" size={0.075} transparent opacity={0.95} depthWrite={false} toneMapped={false} />
                </points>
                {arcs.map((arc, index) => (
                    <line key={index} geometry={arc.geometry}>
                        <lineBasicMaterial color={index % 2 ? "#a855f7" : "#22d3ee"} transparent opacity={0.5} toneMapped={false} />
                    </line>
                ))}
                <points ref={comets}>
                    <bufferGeometry>
                        <bufferAttribute attach="attributes-position" array={cometPositions} count={ARC_COUNT} itemSize={3} />
                    </bufferGeometry>
                    <pointsMaterial map={dot} color="#f0abfc" size={0.22} transparent depthWrite={false} toneMapped={false} />
                </points>
            </group>
        </>
    );
};

const GlobeScene = ({ onReady }) => (
    <Canvas camera={{ position: [0, 0, 6.4], fov: 45 }} dpr={[1, 2]} gl={{ alpha: true, antialias: true }} onCreated={onReady}>
        <Globe />
    </Canvas>
);

export default GlobeScene;
