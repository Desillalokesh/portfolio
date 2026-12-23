import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const INTERVAL_MS = 2800;

const RotatingTitles = ({ titles }) => {
    const [active, setActive] = useState(0);
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        if (titles.length < 2) return undefined;
        const interval = setInterval(() => setActive((i) => (i + 1) % titles.length), INTERVAL_MS);
        return () => clearInterval(interval);
    }, [titles.length]);

    const previous = (active - 1 + titles.length) % titles.length;
    const offset = (index) => {
        if (reduceMotion || index === active) return 0;
        return index === previous ? -10 : 10;
    };

    return (
        <p className="flex items-start justify-center lg:justify-start gap-2 font-mono text-sm sm:text-lg text-cyan-300">
            <span aria-hidden="true" className="text-purple-400">&gt;</span>
            <span className="sr-only">{titles.join(", ")}</span>
            {/* All titles share one grid cell, so the line is always sized to the longest title and never shifts. */}
            <span aria-hidden="true" className="grid text-left">
                {titles.map((title, index) => (
                    <motion.span
                        key={title}
                        className="col-start-1 row-start-1"
                        initial={false}
                        animate={{ opacity: index === active ? 1 : 0, y: offset(index) }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                    >
                        {title}
                    </motion.span>
                ))}
            </span>
        </p>
    );
};

export default RotatingTitles;
