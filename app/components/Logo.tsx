import React from "react";

export default function Logo({ className = "", size = 24 }: { className?: string; size?: number }) {
    // Using currentColor allows the parent div's text color to control the SVG fill/stroke
    return (
        <div className={`flex items-center gap-2 ${className}`}>
            {/* The Icon - "The Balanced Sunrise" */}
            <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-neutral-900">
                {/* The Sunrise Arc */}
                <path d="M2 19C2 13.4772 6.47715 9 12 9C17.5228 9 22 13.4772 22 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                {/* The Focus Dot */}
                <circle cx="12" cy="5" r="2" fill="currentColor"/>
            </svg>

            {/* The Typography */}
            <h1 className="text-lg tracking-tight text-neutral-900">
                <span className="font-light">Daily</span>
                <span className="font-semibold">Zen</span>
            </h1>

        </div>
    );
};