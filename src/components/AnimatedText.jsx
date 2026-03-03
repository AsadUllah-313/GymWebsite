import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

export default function AnimatedText({
    text,
    className,
    el: Wrapper = 'p',
    once = true,
    delay = 0
}) {
    const textArray = Array.isArray(text) ? text : [text];

    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: {
                staggerChildren: 0.12,
                delayChildren: delay * i,
            },
        }),
    };

    const child = {
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: 'spring',
                damping: 12,
                stiffness: 100,
            },
        },
        hidden: {
            opacity: 0,
            y: 20,
            transition: {
                type: 'spring',
                damping: 12,
                stiffness: 100,
            },
        },
    };

    return (
        <Wrapper className={className}>
            <motion.span
                variants={container}
                initial="hidden"
                whileInView="visible"
                viewport={{ once, margin: "-50px" }}
                className="inline-flex flex-wrap"
            >
                {textArray.map((line, lineIndex) => (
                    <span className="block w-full" key={`${line}-${lineIndex}`}>
                        {line.split(' ').map((word, wordIndex) => (
                            <span className="inline-block overflow-hidden mr-[0.25em]" key={`${word}-${wordIndex}`}>
                                <motion.span className="inline-block" variants={child}>
                                    {word}
                                </motion.span>
                            </span>
                        ))}
                    </span>
                ))}
            </motion.span>
        </Wrapper>
    );
}
