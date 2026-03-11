import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: "purple" | "blue" | "cyan" | "pink";
  delay?: number;
}

const glowMap = {
  purple: "hover:shadow-[0_0_30px_hsl(270_100%_65%/0.2)]",
  blue: "hover:shadow-[0_0_30px_hsl(200_100%_50%/0.2)]",
  cyan: "hover:shadow-[0_0_30px_hsl(170_100%_50%/0.2)]",
  pink: "hover:shadow-[0_0_30px_hsl(330_100%_60%/0.2)]",
};

const GlassCard = ({ children, className = "", hover = true, glow = "purple", delay = 0 }: GlassCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    whileHover={hover ? { y: -5, scale: 1.02 } : undefined}
    className={`glass-card p-6 transition-shadow duration-300 ${glowMap[glow]} ${className}`}
  >
    {children}
  </motion.div>
);

export default GlassCard;
