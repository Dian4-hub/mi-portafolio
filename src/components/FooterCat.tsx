"use client";

import { useEffect, useState, useRef } from "react";

export default function FooterCat() {
  const catRef = useRef<HTMLDivElement | null>(null);
  const [headTransform, setHeadTransform] = useState({ rotate: 0, x: 0, y: 0 });
  const [pupilTransform, setPupilTransform] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!catRef.current) return;

      const rect = catRef.current.getBoundingClientRect();
      // Center of the cat's head (approximately)
      const catCenterX = rect.left + rect.width / 2;
      const catCenterY = rect.top + rect.height * 0.35; // Head is in upper third

      const dx = e.clientX - catCenterX;
      const dy = e.clientY - catCenterY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance === 0) return;

      // Normalize vectors
      const nx = dx / distance;
      const ny = dy / distance;

      // Limit head movement (max 10 degrees rotation, max 5px translation)
      const maxHeadRotate = 8; // degrees
      const maxHeadTranslate = 4; // pixels
      const influence = Math.min(1, distance / 350); // scales impact based on distance

      const headRotate = nx * maxHeadRotate * influence;
      const headX = nx * maxHeadTranslate * influence;
      const headY = ny * maxHeadTranslate * influence;

      // Limit pupil translation inside the eye sockets (max 2.5 pixels)
      const maxPupilTranslate = 2.5;
      const pupilX = nx * maxPupilTranslate * influence;
      const pupilY = ny * maxPupilTranslate * influence;

      setHeadTransform({
        rotate: headRotate,
        x: headX,
        y: headY,
      });

      setPupilTransform({
        x: pupilX,
        y: pupilY,
      });
    };

    const handleMouseLeave = () => {
      // Smoothly return to center
      setHeadTransform({ rotate: 0, x: 0, y: 0 });
      setPupilTransform({ x: 0, y: 0 });
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div ref={catRef} className="relative w-24 h-28 mx-auto mt-4 select-none">
      <svg
        viewBox="0 0 120 140"
        className="w-full h-full filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]"
      >
        <style>{`
          .cat-body-part {
            fill: #F8FAFC;
            transition: fill 0.3s ease;
          }
          .cat-accent {
            fill: #E2E8F0;
          }
          .cat-pink {
            fill: #FDA4AF;
          }
          .cat-dark {
            fill: #0B1220;
          }
          
          /* Continuous tail wagging */
          .tail-group {
            transform-origin: 80px 115px;
            animation: tailWag 3.5s ease-in-out infinite;
          }
          @keyframes tailWag {
            0%, 100% { transform: rotate(-4deg); }
            50% { transform: rotate(10deg); }
          }

          /* Breathing sutil scale */
          .breathing-group {
            transform-origin: 60px 130px;
            animation: catBreathe 4s ease-in-out infinite;
          }
          @keyframes catBreathe {
            0%, 100% { transform: scaleY(1) scaleX(1); }
            50% { transform: scaleY(1.025) scaleX(0.99); }
          }

          /* Occasional random blink */
          .eyes-group {
            transform-origin: 60px 52px;
            animation: catBlink 6s infinite;
          }
          @keyframes catBlink {
            0%, 90%, 94%, 100% { transform: scaleY(1); }
            92%, 96% { transform: scaleY(0.05); }
          }
        `}</style>

        {/* Tail (Bottom Layer) */}
        <g className="tail-group">
          <path
            d="M 78 115 
               C 92 112, 102 98, 97 82 
               C 93 68, 104 55, 104 46 
               C 104 38, 93 42, 93 52 
               C 93 64, 84 76, 78 92 Z"
            className="cat-body-part"
          />
          {/* Paw/Tail shadow overlay */}
          <path
            d="M 78 115 C 83 113, 88 102, 85 96 Z"
            className="cat-accent"
          />
        </g>

        {/* Breathing Group (Body, Head and Paws) */}
        <g className="breathing-group">
          
          {/* Main Body */}
          <path
            d="M 38 120 
               C 34 85, 48 70, 60 70 
               C 72 70, 86 85, 82 120 
               C 81 126, 39 126, 38 120 Z"
            className="cat-body-part"
          />
          
          {/* Front Left Paw */}
          <ellipse cx="48" cy="126" rx="7" ry="5" className="cat-body-part" />
          <path d="M 45 128 L 45 131 M 51 128 L 51 131" stroke="#E2E8F0" strokeWidth="1" strokeLinecap="round" />

          {/* Front Right Paw */}
          <ellipse cx="72" cy="126" rx="7" ry="5" className="cat-body-part" />
          <path d="M 69 128 L 69 131 M 75 128 L 75 131" stroke="#E2E8F0" strokeWidth="1" strokeLinecap="round" />

          {/* Head & Face Group (Follows Cursor) */}
          <g
            style={{
              transform: `translate(${headTransform.x}px, ${headTransform.y}px) rotate(${headTransform.rotate}deg)`,
              transformOrigin: "60px 52px",
              transition: "transform 0.15s ease-out",
            }}
          >
            {/* Left Ear */}
            <path d="M 33 42 L 23 15 L 48 30 Z" className="cat-body-part" />
            <path d="M 35 39 L 27 19 L 44 30 Z" className="cat-pink" />

            {/* Right Ear */}
            <path d="M 87 42 L 97 15 L 72 30 Z" className="cat-body-part" />
            <path d="M 85 39 L 93 19 L 76 30 Z" className="cat-pink" />

            {/* Head Shape */}
            <path
              d="M 32 46 
                 C 29 58, 38 72, 60 72 
                 C 82 72, 91 58, 88 46 
                 C 85 35, 75 32, 60 32 
                 C 45 32, 35 35, 32 46 Z"
              className="cat-body-part"
            />

            {/* Eyes Group (Blinks & Pupils Move) */}
            <g className="eyes-group">
              {/* Left Eye Socket */}
              <ellipse cx="46" cy="50" rx="5" ry="6" className="cat-accent" />
              {/* Left Pupil */}
              <circle
                cx={46 + pupilTransform.x}
                cy={50 + pupilTransform.y}
                r="3"
                className="cat-dark"
                style={{ transition: "transform 0.15s ease-out" }}
              />
              {/* Eye shine reflection */}
              <circle
                cx={44.5 + pupilTransform.x}
                cy={48.5 + pupilTransform.y}
                r="1"
                fill="#FFFFFF"
                style={{ transition: "transform 0.15s ease-out" }}
              />

              {/* Right Eye Socket */}
              <ellipse cx="74" cy="50" rx="5" ry="6" className="cat-accent" />
              {/* Right Pupil */}
              <circle
                cx={74 + pupilTransform.x}
                cy={50 + pupilTransform.y}
                r="3"
                className="cat-dark"
                style={{ transition: "transform 0.15s ease-out" }}
              />
              {/* Eye shine reflection */}
              <circle
                cx={72.5 + pupilTransform.x}
                cy={48.5 + pupilTransform.y}
                r="1"
                fill="#FFFFFF"
                style={{ transition: "transform 0.15s ease-out" }}
              />
            </g>

            {/* Nose */}
            <polygon points="58,58 62,58 60,60" className="cat-pink" />

            {/* Mouth */}
            <path
              d="M 56 62 Q 58 64 60 62 Q 62 64 64 62"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
