import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

const SPRING = { stiffness: 220, damping: 22 };

// Tilts its content towards a mouse pointer in 3D. Touch input and reduced-motion users get a static block.
const Tilt = ({ children, className = "", max = 8 }) => {
    const reduceMotion = useReducedMotion();
    const pointerX = useMotionValue(0.5);
    const pointerY = useMotionValue(0.5);
    const rotateX = useSpring(useTransform(pointerY, [0, 1], [max, -max]), SPRING);
    const rotateY = useSpring(useTransform(pointerX, [0, 1], [-max, max]), SPRING);

    if (reduceMotion) return <div className={className}>{children}</div>;

    const handleMove = (event) => {
        if (event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        pointerX.set((event.clientX - rect.left) / rect.width);
        pointerY.set((event.clientY - rect.top) / rect.height);
    };

    const reset = () => {
        pointerX.set(0.5);
        pointerY.set(0.5);
    };

    return (
        <motion.div
            className={className}
            style={{ rotateX, rotateY, transformPerspective: 900 }}
            onPointerMove={handleMove}
            onPointerLeave={reset}
        >
            {children}
        </motion.div>
    );
};

export default Tilt;
