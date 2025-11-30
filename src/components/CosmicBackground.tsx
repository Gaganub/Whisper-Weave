import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const CosmicBackground: React.FC = () => {
    const [stars, setStars] = useState<{ id: number; x: number; y: number; size: number; delay: number }[]>([]);

    useEffect(() => {
        const generatedStars = Array.from({ length: 50 }).map((_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 2 + 1,
            delay: Math.random() * 5,
        }));
        setStars(generatedStars);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            {/* Deep Space Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-black via-[#090910] to-[#1a1a2e]" />

            {/* Twinkling Stars */}
            {stars.map(star => (
                <motion.div
                    key={star.id}
                    className="absolute bg-white rounded-full"
                    style={{
                        left: `${star.x}%`,
                        top: `${star.y}%`,
                        width: star.size,
                        height: star.size,
                    }}
                    animate={{
                        opacity: [0.2, 1, 0.2],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: 3 + Math.random() * 2,
                        repeat: Infinity,
                        delay: star.delay,
                    }}
                />
            ))}

            {/* Shooting Stars */}
            <ShootingStar delay={2} />
            <ShootingStar delay={7} />
            <ShootingStar delay={15} />
            <ShootingStar delay={23} />
        </div>
    );
};

const ShootingStar = ({ delay }: { delay: number }) => {
    return (
        <motion.div
            initial={{ x: -100, y: -100, opacity: 0 }}
            animate={{
                x: ['100vw', '0vw'], // Moving across
                y: ['0vh', '100vh'],
                opacity: [0, 1, 0]
            }}
            transition={{
                duration: 1.5,
                ease: "easeInOut",
                repeat: Infinity,
                repeatDelay: 10 + Math.random() * 10,
                delay: delay
            }}
            className="absolute w-[100px] h-[1px] bg-gradient-to-r from-transparent via-blue-200 to-transparent"
            style={{
                top: Math.random() * 50 + '%',
                left: Math.random() * 100 + '%',
                transform: 'rotate(45deg)'
            }}
        />
    );
};
