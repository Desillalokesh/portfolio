import { Component, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { CAN_RENDER_3D } from "../../utils/device";

// Renders nothing if a scene throws, e.g. when the WebGL context cannot be created; the fallback stays visible.
class SceneBoundary extends Component {
    state = { failed: false };

    static getDerivedStateFromError() {
        return { failed: true };
    }

    render() {
        return this.state.failed ? null : this.props.children;
    }
}

/**
 * Renders a lazily imported 3D scene while it is near the viewport. The lightweight fallback is shown
 * on devices that skip 3D, and underneath the scene until it calls onReady, so the space is never empty.
 * className must give the container a size and a position (relative, absolute or fixed).
 */
const Lazy3D = ({ scene: Scene, fallback = null, className = "", rootMargin = "200px" }) => {
    const ref = useRef(null);
    const [nearViewport, setNearViewport] = useState(false);
    const [ready, setReady] = useState(false);
    const handleReady = useCallback(() => setReady(true), []);

    useEffect(() => {
        if (!CAN_RENDER_3D) return undefined;
        const observer = new IntersectionObserver(([entry]) => {
            setNearViewport(entry.isIntersecting);
            if (!entry.isIntersecting) setReady(false);
        }, { rootMargin });
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, [rootMargin]);

    if (!CAN_RENDER_3D) return <div className={className}>{fallback}</div>;

    return (
        <div ref={ref} className={className}>
            {!ready && <div className="absolute inset-0 flex flex-col justify-center">{fallback}</div>}
            {nearViewport && (
                <SceneBoundary>
                    <Suspense fallback={null}>
                        <Scene onReady={handleReady} />
                    </Suspense>
                </SceneBoundary>
            )}
        </div>
    );
};

export default Lazy3D;
