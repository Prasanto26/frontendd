"use client";

import { useState, useEffect, useRef } from "react";

export const CursorFollower = () => {
    const mousePosition = useRef({ x: 0, y: 0 });
    const dotPosition = useRef({ x: 0, y: 0 });
    const borderDotPosition = useRef({ x: 0, y: 0 });

    const [mounted, setMounted] = useState(false);
    const [renderPos, setRenderPos] = useState({
        dot: { x: 0, y: 0 },
        border: { x: 0, y: 0 }
    });
    const [isHovering, setIsHovering] = useState(false);

    const DOT_SMOOTHNESS = 0.2;
    const BORDER_DOT_SMOOTHNESS = 0.1;

    useEffect(() => {
        setMounted(true);
        const handleMouseMove = (e: MouseEvent) => {
            mousePosition.current = { x: e.clientX, y: e.clientY };
        };

        const handleMouseEnter = () => setIsHovering(true);
        const handleMouseLeave = () => setIsHovering(false);

        window.addEventListener("mousemove", handleMouseMove);

        // Initial setup for interactive elements
        const updateInteractiveListeners = () => {
            const interactiveElements = document.querySelectorAll(
                "a, button, img, input, textarea, select, .cursor-pointer"
            );
            interactiveElements.forEach((element) => {
                element.addEventListener("mouseenter", handleMouseEnter);
                element.addEventListener("mouseleave", handleMouseLeave);
            });
            return interactiveElements;
        };

        let interactiveElements = updateInteractiveListeners();

        // Use a MutationObserver to handle dynamically added elements
        const observer = new MutationObserver(() => {
            // Clean up old listeners
            interactiveElements.forEach((element) => {
                element.removeEventListener("mouseenter", handleMouseEnter);
                element.removeEventListener("mouseleave", handleMouseLeave);
            });
            // Re-add to all (including new ones)
            interactiveElements = updateInteractiveListeners();
        });

        observer.observe(document.body, { childList: true, subtree: true });

        const animate = () => {
            const lerp = (start: number, end: number, factor: number) => {
                return start + (end - start) * factor;
            };

            dotPosition.current.x = lerp(dotPosition.current.x, mousePosition.current.x, DOT_SMOOTHNESS);
            dotPosition.current.y = lerp(dotPosition.current.y, mousePosition.current.y, DOT_SMOOTHNESS);

            borderDotPosition.current.x = lerp(borderDotPosition.current.x, mousePosition.current.x, BORDER_DOT_SMOOTHNESS);
            borderDotPosition.current.y = lerp(borderDotPosition.current.y, mousePosition.current.y, BORDER_DOT_SMOOTHNESS);

            setRenderPos({
                dot: { x: dotPosition.current.x, y: dotPosition.current.y },
                border: { x: borderDotPosition.current.x, y: borderDotPosition.current.y },
            });

            requestAnimationFrame(animate);
        };

        const animationId = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            interactiveElements.forEach((element) => {
                element.removeEventListener("mouseenter", handleMouseEnter);
                element.removeEventListener("mouseleave", handleMouseLeave);
            });
            observer.disconnect();
            cancelAnimationFrame(animationId);
        };
    }, []);

    if (!mounted) return null;

    return (
        <div className="pointer-events-none fixed inset-0 z-[9999]">
            <div
                className="absolute rounded-full bg-orange-500"
                style={{
                    width: "6px",
                    height: "6px",
                    transform: "translate(-50%, -50%)",
                    left: `${renderPos.dot.x}px`,
                    top: `${renderPos.dot.y}px`,
                }}
            />

            <div
                className="absolute rounded-full border-2 border-orange-500/50"
                style={{
                    width: isHovering ? "48px" : "32px",
                    height: isHovering ? "48px" : "32px",
                    transform: "translate(-50%, -50%)",
                    left: `${renderPos.border.x}px`,
                    top: `${renderPos.border.y}px`,
                    transition: "width 0.3s, height 0.3s, border-color 0.3s",
                    backgroundColor: isHovering ? "rgba(249, 115, 22, 0.1)" : "transparent",
                }}
            />
        </div>
    );
};
