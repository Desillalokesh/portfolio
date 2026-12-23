import { createElement, useEffect, useMemo, useRef, useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Canvas, useFrame } from "@react-three/fiber";
import { CanvasTexture, MathUtils, SRGBColorSpace } from "three";
import { FEATURED_SKILLS } from "../../data/skills";

const COLUMNS = 6;
const SPACING = 2.7;

// Draws a react-icons glyph onto a canvas texture once its SVG has loaded.
function iconTexture(Icon, color) {
    const size = 256;
    const glyph = size * 0.62;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;

    const image = new Image();
    image.onload = () => {
        canvas.getContext("2d").drawImage(image, (size - glyph) / 2, (size - glyph) / 2, glyph, glyph);
        texture.needsUpdate = true;
    };
    const svg = renderToStaticMarkup(createElement(Icon, { size: glyph, color }));
    image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    return texture;
}

const Ball = ({ skill, position, phase }) => {
    const group = useRef(null);
    const [hovered, setHovered] = useState(false);
    const texture = useMemo(() => iconTexture(skill.icon, skill.color), [skill]);
    useEffect(() => () => texture.dispose(), [texture]);

    useFrame(({ clock }) => {
        const t = clock.elapsedTime + phase;
        const ball = group.current;
        ball.position.y = position[1] + Math.sin(t * 1.3) * 0.14;
        ball.rotation.z = Math.sin(t * 0.9) * 0.12;
        ball.rotation.y = MathUtils.lerp(ball.rotation.y, hovered ? Math.sin(t * 3) * 0.45 : Math.sin(t * 0.7) * 0.2, 0.1);
        ball.scale.setScalar(MathUtils.lerp(ball.scale.x, hovered ? 1.2 : 1, 0.15));
    });

    return (
        <group ref={group} position={position}>
            <mesh
                onPointerOver={(event) => {
                    event.stopPropagation();
                    setHovered(true);
                }}
                onPointerOut={() => setHovered(false)}
            >
                <icosahedronGeometry args={[1, 1]} />
                <meshStandardMaterial
                    color="#1b2740"
                    emissive={skill.color}
                    emissiveIntensity={hovered ? 0.22 : 0.05}
                    flatShading
                    roughness={0.45}
                    metalness={0.2}
                />
            </mesh>
            <mesh position={[0, 0, 1.01]}>
                <planeGeometry args={[1.15, 1.15]} />
                <meshBasicMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
            </mesh>
        </group>
    );
};

const TechBallsScene = ({ onReady }) => {
    const rows = Math.ceil(FEATURED_SKILLS.length / COLUMNS);
    return (
        <Canvas
            orthographic
            camera={{ position: [0, 0, 10], zoom: 40 }}
            dpr={[1, 2]}
            gl={{ alpha: true, antialias: true }}
            onCreated={onReady}
        >
            <ambientLight intensity={0.7} />
            <directionalLight position={[0, 4, 6]} intensity={1.6} />
            <directionalLight position={[-6, 2, 4]} intensity={1.1} color="#22d3ee" />
            <directionalLight position={[6, -2, 4]} intensity={1.1} color="#a855f7" />
            {FEATURED_SKILLS.map((skill, index) => {
                const column = index % COLUMNS;
                const row = Math.floor(index / COLUMNS);
                const x = (column - (COLUMNS - 1) / 2) * SPACING;
                const y = ((rows - 1) / 2 - row) * SPACING;
                return <Ball key={skill.name} skill={skill} position={[x, y, 0]} phase={index * 0.7} />;
            })}
        </Canvas>
    );
};

export default TechBallsScene;
