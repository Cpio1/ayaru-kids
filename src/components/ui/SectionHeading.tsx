"use client";

import { motion } from "motion/react";
import { Squiggle } from "@/components/decor/shapes";

type Props = {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "center" | "left";
  tone?: string;
  id?: string;
};

export function SectionHeading({ eyebrow, title, lead, align = "center", tone = "#CDBBFF", id }: Props) {
  const center = align === "center";
  return (
    <div className={`relative ${center ? "mx-auto text-center" : ""} max-w-3xl`}>
      {eyebrow && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className={`font-hand text-2xl leading-none text-plum-soft sm:text-[1.7rem] ${center ? "" : ""}`}
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        id={id}
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="mt-2 font-display text-[clamp(1.75rem,4.2vw,3.1rem)] font-black leading-[1.18] text-plum text-balance"
      >
        {title}
      </motion.h2>
      <Squiggle className={`mt-3 h-4 w-28 ${center ? "mx-auto" : ""}`} color={tone} />
      {lead && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-4 text-[1.05rem] leading-relaxed text-plum/80 sm:text-lg text-pretty"
        >
          {lead}
        </motion.p>
      )}
    </div>
  );
}
