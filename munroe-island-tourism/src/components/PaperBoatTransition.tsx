import React from 'react';
import { motion } from 'motion/react';

interface PaperBoatTransitionProps {
  direction: 1 | -1;
  children: React.ReactNode;
}

const CREASE_DEG = 36.87; // Exact atan(3/4) diagonal angle for a 4:3 origami sheet

/**
 * Slow (4.0s) true-3D origami transition where the actual outgoing page folds
 * into a high-contrast, unmistakable 3D paper boat that sails across ripples
 * before unveiling the next page.
 */
export const PaperBoatTransition: React.FC<PaperBoatTransitionProps> = ({
  direction,
  children,
}) => {
  const sailTargetX = direction > 0 ? '48vw' : '-48vw';

  return (
    <div
      aria-hidden="true"
      style={{ perspective: '780px' }}
      className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center overflow-hidden"
    >
      {/* 3D Camera Stage */}
      <motion.div
        initial={{
          scale: 1.14,
          rotateX: 0,
          rotateY: 0,
          rotateZ: 0,
          x: '0vw',
          y: 0,
          opacity: 1,
        }}
        animate={{
          scale: [1.14, 0.94, 0.92, 0.88, 0.82, 0.72],
          rotateX: [0, 14, 18, 26, 20, 14],
          rotateY:
            direction > 0
              ? [0, -10, -14, -22, -16, -8]
              : [0, 10, 14, 22, 16, 8],
          rotateZ:
            direction > 0
              ? [0, 0, 0, 0, -4, 3]
              : [0, 0, 0, 0, 4, -3],
          x: ['0vw', '0vw', '0vw', '0vw', '10vw', sailTargetX],
          y: [0, -6, -2, 8, 14, 6],
          opacity: [1, 1, 1, 1, 1, 0],
        }}
        transition={{
          duration: 4.0,
          times: [0, 0.16, 0.44, 0.64, 0.8, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ transformStyle: 'preserve-3d', willChange: 'transform, opacity' }}
        className="relative w-[min(84vw,520px)] aspect-[4/3]"
      >
        {/* Floating Ground Shadow Beneath 3D Sheet/Boat */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: [0, 0.5, 0.6, 0.55, 0], scale: [0.9, 0.88, 0.8, 0.72, 0.55] }}
          transition={{ duration: 4.0, times: [0, 0.2, 0.55, 0.84, 1] }}
          style={{ transform: 'translateY(46px) translateZ(-60px) rotateX(75deg)' }}
          className="absolute inset-x-8 bottom-0 h-20 rounded-full bg-[#091E17]/40 blur-xl"
        />

        {/* === LAYER A: CENTER PAGE BODY (morphs cleanly into boat hull) === */}
        <motion.div
          animate={{
            clipPath: [
              'polygon(50% 0%, 75% 25%, 100% 50%, 100% 100%, 0% 100%, 0% 50%, 25% 25%)',
              'polygon(50% 0%, 75% 25%, 100% 50%, 100% 100%, 0% 100%, 0% 50%, 25% 25%)',
              'polygon(50% 0%, 75% 25%, 100% 50%, 100% 76%, 0% 76%, 0% 50%, 25% 25%)',
              'polygon(50% 12%, 64% 48%, 94% 44%, 76% 78%, 24% 78%, 6% 44%, 36% 48%)',
              'polygon(50% 12%, 64% 48%, 94% 44%, 76% 78%, 24% 78%, 6% 44%, 36% 48%)',
            ],
          }}
          transition={{
            duration: 4.0,
            times: [0, 0.44, 0.56, 0.66, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute inset-0 bg-[#EFF5F0] overflow-hidden"
        >
          <div className="w-full h-full overflow-hidden">{children}</div>

          {/* Center vertical crease */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.65, 0.9, 0.9] }}
            transition={{ duration: 4.0, times: [0, 0.18, 0.6, 1] }}
            className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#0E4D3B]/55 via-[#11241E]/35 to-transparent"
          />
        </motion.div>

        {/* === LAYER A2: UNCLIPPED HIGH-CONTRAST 3D PAPER BOAT SHELL & OUTLINE === */}
        {/* Placed OUTSIDE clipPath so the crisp emerald/gold boat silhouette & borders never clip! */}
        <motion.svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0, 0.95, 1] }}
          transition={{ duration: 4.0, times: [0, 0.52, 0.66, 1] }}
          className="absolute inset-0 w-full h-full pointer-events-none drop-shadow-[0_14px_24px_rgba(14,77,59,0.28)]"
        >
          {/* Deep emerald/teal recessed inner hull pockets (gives immediate 3D boat contrast) */}
          <polygon points="6,44 36,48 34,55" fill="#0E4D3B" fillOpacity="0.88" />
          <polygon points="94,44 64,48 66,55" fill="#09382B" fillOpacity="0.92" />

          {/* Central sail facets (light ivory left + warm parchment shadow right, letting page peek through) */}
          <polygon points="50,12 34,55 50,58" fill="#FFFFFF" fillOpacity="0.72" />
          <polygon points="50,12 50,58 66,55" fill="#DDD4C0" fillOpacity="0.82" />

          {/* Outer folded hull panels */}
          <polygon points="6,44 50,58 50,78 24,78" fill="#FAF7EE" fillOpacity="0.78" />
          <polygon points="50,58 94,44 76,78 50,78" fill="#D5CBB4" fillOpacity="0.86" />

          {/* Bold crisp emerald perimeter & origami crease lines */}
          <path
            d="M50 12 L64 48 L94 44 L76 78 L24 78 L6 44 L36 48 Z"
            stroke="#0E4D3B"
            strokeWidth="1.1"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d="M50 12 L50 78 M6 44 L50 58 L94 44 M34 55 L50 12 L66 55"
            stroke="#0E4D3B"
            strokeOpacity="0.7"
            strokeWidth="0.75"
            strokeLinejoin="round"
            fill="none"
          />

          {/* Brushed champagne-gold keel waterline accent */}
          <line
            x1="24"
            y1="78"
            x2="76"
            y2="78"
            stroke="#B48A3E"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </motion.svg>

        {/* === LAYER B: TOP-LEFT 3D HINGED CORNER FLAP === */}
        <motion.div
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{ duration: 4.0, times: [0, 0.56, 0.64, 1] }}
          style={{ transformStyle: 'preserve-3d' }}
          className="absolute inset-0"
        >
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 0,
              width: 0,
              height: 0,
              transform: `rotate(${-CREASE_DEG}deg)`,
              transformStyle: 'preserve-3d',
            }}
          >
            <motion.div
              initial={{ rotateX: 0 }}
              animate={{ rotateX: [0, 0, -170, -170] }}
              transition={{
                duration: 4.0,
                times: [0, 0.16, 0.44, 1],
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  width: 'min(84vw, 520px)',
                  aspectRatio: '4 / 3',
                  transform: `translate(-50%, 0) rotate(${CREASE_DEG}deg)`,
                  transformOrigin: '50% 0%',
                  transformStyle: 'preserve-3d',
                }}
              >
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    clipPath: 'polygon(0% 0%, 50% 0%, 0% 50%)',
                  }}
                  className="absolute inset-0 bg-[#EFF5F0] overflow-hidden"
                >
                  {children}
                </div>
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    clipPath: 'polygon(50% 0%, 100% 0%, 100% 50%)',
                  }}
                  className="absolute inset-0 bg-gradient-to-br from-[#F7FAF7] via-[#DDE8DF] to-[#C2D5C6] border-2 border-[#0E4D3B]/35 shadow-md"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* === LAYER C: TOP-RIGHT 3D HINGED CORNER FLAP === */}
        <motion.div
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{ duration: 4.0, times: [0, 0.56, 0.64, 1] }}
          style={{ transformStyle: 'preserve-3d' }}
          className="absolute inset-0"
        >
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 0,
              width: 0,
              height: 0,
              transform: `rotate(${CREASE_DEG}deg)`,
              transformStyle: 'preserve-3d',
            }}
          >
            <motion.div
              initial={{ rotateX: 0 }}
              animate={{ rotateX: [0, 0, -170, -170] }}
              transition={{
                duration: 4.0,
                times: [0, 0.16, 0.44, 1],
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  width: 'min(84vw, 520px)',
                  aspectRatio: '4 / 3',
                  transform: `translate(-50%, 0) rotate(${-CREASE_DEG}deg)`,
                  transformOrigin: '50% 0%',
                  transformStyle: 'preserve-3d',
                }}
              >
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    clipPath: 'polygon(50% 0%, 100% 0%, 100% 50%)',
                  }}
                  className="absolute inset-0 bg-[#EFF5F0] overflow-hidden"
                >
                  {children}
                </div>
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    clipPath: 'polygon(0% 0%, 50% 0%, 0% 50%)',
                  }}
                  className="absolute inset-0 bg-gradient-to-bl from-[#F2F7F3] via-[#D6E3D8] to-[#B7CCBC] border-2 border-[#0E4D3B]/35 shadow-md"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* === LAYER D: BOTTOM BRIM 3D HINGED FLAP === */}
        <motion.div
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{ duration: 4.0, times: [0, 0.56, 0.64, 1] }}
          style={{ transformStyle: 'preserve-3d' }}
          className="absolute inset-0"
        >
          <motion.div
            initial={{ rotateX: 0 }}
            animate={{ rotateX: [0, 0, 166, 166] }}
            transition={{
              duration: 4.0,
              times: [0, 0.42, 0.6, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              transformOrigin: '50% 76%',
              transformStyle: 'preserve-3d',
            }}
            className="absolute inset-0"
          >
            <div
              style={{
                backfaceVisibility: 'hidden',
                clipPath: 'polygon(0% 76%, 100% 76%, 100% 100%, 0% 100%)',
              }}
              className="absolute inset-0 bg-[#EFF5F0] overflow-hidden"
            >
              {children}
            </div>
            <div
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateX(180deg)',
                clipPath: 'polygon(0% 76%, 100% 76%, 100% 100%, 0% 100%)',
              }}
              className="absolute inset-0 bg-gradient-to-t from-[#EFF5F0] via-[#D6E3D8] to-[#BACFC0] border-t-2 border-[#0E4D3B]/45 shadow-md"
            />
          </motion.div>
        </motion.div>

        {/* === LAYER E: BOLD EMERALD & GOLD BACKWATER RIPPLES BENEATH SAILING BOAT === */}
        <motion.svg
          viewBox="0 0 360 44"
          initial={{ opacity: 0, scaleX: 0.45 }}
          animate={{
            opacity: [0, 0, 0.95, 0],
            scaleX: [0.45, 0.7, 1.15, 1.4],
          }}
          transition={{
            duration: 4.0,
            times: [0, 0.58, 0.76, 1],
            ease: 'easeOut',
          }}
          className="absolute -bottom-7 left-1/2 -translate-x-1/2 w-[380px] max-w-full h-auto"
          fill="none"
        >
          <path
            d="M20 15 Q95 27 180 15 T340 15"
            stroke="#0E4D3B"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeOpacity="0.8"
          />
          <path
            d="M64 29 Q130 37 190 29 T296 29"
            stroke="#B48A3E"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeOpacity="0.75"
          />
        </motion.svg>
      </motion.div>
    </div>
  );
};
