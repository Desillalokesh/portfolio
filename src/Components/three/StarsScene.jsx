import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { makeDotTexture } from "./textures";

// Points spread evenly through the volume of a sphere.
function pointsInSphere(count, radius) {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
        const r = radius * Math.cbrt(Math.random());
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
}

const StarLayer = ({ count, color, size, speed, map }) => {
    const ref = useRef(null);
    const positions = useMemo(() => pointsInSphere(count, 1.4), [count]);

    useFrame((_, delta) => {
        ref.current.rotation.x -= delta * speed;
        ref.current.rotation.y -= delta * speed * 0.7;
    });

    return (
        <points ref={ref} rotation={[0, 0, Math.PI / 4]}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" array={positions} count={count} itemSize={3} />
            </bufferGeometry>
            <pointsMaterial
                map={map}
                color={color}
                size={size}
                sizeAttenuation
                transparent
                opacity={0.85}
                depthWrite={false}
                toneMapped={false}
            />
        </points>
    );
};

const StarsScene = ({ onReady }) => {
    const dot = useMemo(() => makeDotTexture(), []);
    useEffect(() => () => dot.dispose(), [dot]);

    return (
        <Canvas
            camera={{ position: [0, 0, 1] }}
            dpr={[1, 1.5]}
            gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
            onCreated={onReady}
        >
            <StarLayer count={1800} color="#a5f3fc" size={0.006} speed={0.04} map={dot} />
            <StarLayer count={900} color="#c4b5fd" size={0.008} speed={0.028} map={dot} />
        </Canvas>
    );
};

export default StarsScene;
