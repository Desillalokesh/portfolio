import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { AdditiveBlending, MathUtils, Shape, ShapeGeometry, SRGBColorSpace, TextureLoader } from "three";
import photoUrl from "../../assets/personal/profile-hero.webp";
import { makeDotTexture } from "./textures";

// Rounded rectangle whose UVs run 0..1 across it, so a texture fills the whole shape.
function roundedRect(width, height, radius) {
    const x = -width / 2;
    const y = -height / 2;
    const shape = new Shape();
    shape.moveTo(x + radius, y);
    shape.lineTo(x + width - radius, y);
    shape.quadraticCurveTo(x + width, y, x + width, y + radius);
    shape.lineTo(x + width, y + height - radius);
    shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    shape.lineTo(x + radius, y + height);
    shape.quadraticCurveTo(x, y + height, x, y + height - radius);
    shape.lineTo(x, y + radius);
    shape.quadraticCurveTo(x, y, x + radius, y);
    const geometry = new ShapeGeometry(shape, 12);
    const { position, uv } = geometry.attributes;
    for (let i = 0; i < uv.count; i += 1) {
        uv.setXY(i, (position.getX(i) - x) / width, (position.getY(i) - y) / height);
    }
    return geometry;
}

// Particles scattered in a shell around the card.
function shellPoints(count, inner, outer) {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
        const r = inner + Math.random() * (outer - inner);
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.8;
        positions[i * 3 + 2] = r * Math.cos(phi) * 0.6;
    }
    return positions;
}

// Pointer position over the whole window, from -1 to 1 on each axis.
function useWindowPointer() {
    const pointer = useRef({ x: 0, y: 0 });
    useEffect(() => {
        const handleMove = (event) => {
            pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
            pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
        };
        window.addEventListener("pointermove", handleMove);
        return () => window.removeEventListener("pointermove", handleMove);
    }, []);
    return pointer;
}

const Hologram = ({ onReady }) => {
    const group = useRef(null);
    const ringA = useRef(null);
    const ringB = useRef(null);
    const particles = useRef(null);
    const pointer = useWindowPointer();

    const photo = useLoader(TextureLoader, photoUrl);
    photo.colorSpace = SRGBColorSpace;

    const card = useMemo(() => roundedRect(3.2, 3.2, 0.2), []);
    const frame = useMemo(() => roundedRect(3.3, 3.3, 0.24), []);
    const glow = useMemo(() => roundedRect(3.7, 3.7, 0.45), []);
    const dot = useMemo(() => makeDotTexture(), []);
    const particlePositions = useMemo(() => shellPoints(90, 2.1, 3.1), []);

    useEffect(() => () => [card, frame, glow, dot].forEach((resource) => resource.dispose()), [card, frame, glow, dot]);

    // Mounted only once the photo texture has loaded, so the 2D card can now be removed.
    useEffect(() => {
        onReady?.();
    }, [onReady]);

    useFrame(({ clock }, delta) => {
        const t = clock.elapsedTime;
        group.current.rotation.y = MathUtils.lerp(group.current.rotation.y, pointer.current.x * 0.35, 0.05);
        group.current.rotation.x = MathUtils.lerp(group.current.rotation.x, pointer.current.y * 0.2, 0.05);
        group.current.position.y = Math.sin(t * 0.8) * 0.08;
        ringA.current.rotation.z += delta * 0.25;
        ringB.current.rotation.z -= delta * 0.18;
        particles.current.rotation.y += delta * 0.08;
    });

    return (
        <group ref={group}>
            <mesh geometry={glow} position={[0, 0, -0.06]}>
                <meshBasicMaterial color="#22d3ee" transparent opacity={0.12} blending={AdditiveBlending} toneMapped={false} />
            </mesh>
            <mesh geometry={frame} position={[0, 0, -0.02]}>
                <meshBasicMaterial color="#22d3ee" transparent opacity={0.55} toneMapped={false} />
            </mesh>
            <mesh geometry={card}>
                <meshBasicMaterial map={photo} toneMapped={false} />
            </mesh>

            <mesh ref={ringA} rotation={[1.25, 0.2, 0]}>
                <torusGeometry args={[2.35, 0.012, 8, 160]} />
                <meshBasicMaterial color="#22d3ee" transparent opacity={0.7} toneMapped={false} />
            </mesh>
            <mesh ref={ringB} rotation={[1.1, -0.45, 0.4]}>
                <torusGeometry args={[2.55, 0.01, 8, 160]} />
                <meshBasicMaterial color="#a855f7" transparent opacity={0.6} toneMapped={false} />
            </mesh>

            <points ref={particles}>
                <bufferGeometry>
                    <bufferAttribute attach="attributes-position" array={particlePositions} count={90} itemSize={3} />
                </bufferGeometry>
                <pointsMaterial map={dot} color="#a5f3fc" size={0.09} transparent depthWrite={false} toneMapped={false} />
            </points>
        </group>
    );
};

const HeroScene = ({ onReady }) => (
    <Canvas camera={{ position: [0, 0, 6.8], fov: 42 }} dpr={[1, 2]} gl={{ alpha: true, antialias: true }}>
        <Hologram onReady={onReady} />
    </Canvas>
);

export default HeroScene;
