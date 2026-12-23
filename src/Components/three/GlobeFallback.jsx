// Static stand-in for the 3D globe on devices that skip WebGL.
const GlobeFallback = () => (
    <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden="true">
        <defs>
            <radialGradient id="globe-glow" cx="50%" cy="50%" r="50%">
                <stop offset="70%" stopColor="#a855f7" stopOpacity="0" />
                <stop offset="88%" stopColor="#a855f7" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
            </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="190" fill="url(#globe-glow)" />
        <circle cx="200" cy="200" r="150" fill="#070d1c" stroke="#22d3ee" strokeOpacity="0.5" />
        <g fill="none" stroke="#a855f7" strokeOpacity="0.3">
            <ellipse cx="200" cy="200" rx="150" ry="52" />
            <ellipse cx="200" cy="200" rx="150" ry="104" />
            <ellipse cx="200" cy="200" rx="52" ry="150" />
            <ellipse cx="200" cy="200" rx="104" ry="150" />
            <path d="M50 200h300M200 50v300" />
        </g>
        <g fill="none" stroke="#22d3ee" strokeOpacity="0.6" strokeWidth="1.5">
            <path d="M120 150Q200 60 285 135" />
            <path d="M110 250Q190 330 290 240" />
        </g>
        <g fill="#22d3ee">
            <circle cx="120" cy="150" r="4" />
            <circle cx="285" cy="135" r="4" />
            <circle cx="110" cy="250" r="4" />
            <circle cx="290" cy="240" r="4" fill="#f0abfc" />
        </g>
    </svg>
);

export default GlobeFallback;
