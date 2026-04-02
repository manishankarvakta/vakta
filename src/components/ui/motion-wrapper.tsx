import { motion, Variants } from "framer-motion";
import { ReactNode } from "react";

interface MotionWrapperProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  type?: "fade" | "slide" | "scale" | "rotate3d";
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0 },
};

const fadeDown: Variants = {
  hidden: { opacity: 0, y: -60 },
  visible: { opacity: 1, y: 0 },
};

const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0 },
};

const fadeRight: Variants = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0 },
};

const scale: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 },
};

const rotate3d: Variants = {
  hidden: { opacity: 0, rotateX: 45, rotateY: -20, scale: 0.9 },
  visible: { opacity: 1, rotateX: 0, rotateY: 0, scale: 1 },
};

const getVariants = (direction: string, type: string): Variants => {
  if (type === "scale") return scale;
  if (type === "rotate3d") return rotate3d;
  
  switch (direction) {
    case "down":
      return fadeDown;
    case "left":
      return fadeLeft;
    case "right":
      return fadeRight;
    default:
      return fadeUp;
  }
};

export const MotionWrapper = ({
  children,
  className = "",
  delay = 0,
  direction = "up",
  type = "fade",
}: MotionWrapperProps) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.25, 0.4, 0.25, 1],
      }}
      variants={getVariants(direction, type)}
      className={`gpu-accelerated ${className}`}
      style={{ 
        perspective: type === "rotate3d" ? 1000 : undefined,
        transform: "translateZ(0)",
      }}
    >
      {children}
    </motion.div>
  );
};

// Stagger container for lists
export const StaggerContainer = ({
  children,
  className = "",
  staggerDelay = 0.1,
}: {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      transition={{ staggerChildren: staggerDelay }}
      className={`gpu-accelerated ${className}`}
      style={{ transform: "translateZ(0)" }}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem = ({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 40, rotateX: 15 },
        visible: { opacity: 1, y: 0, rotateX: 0 },
      }}
      transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
      className={`gpu-accelerated ${className}`}
      style={{ 
        transformStyle: "preserve-3d",
        transform: "translateZ(0)",
      }}
    >
      {children}
    </motion.div>
  );
};

// 3D Card with tilt effect
export const Card3D = ({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) => {
  return (
    <motion.div
      className={`gpu-accelerated ${className}`}
      whileHover={{
        rotateY: 5,
        rotateX: -5,
        scale: 1.02,
        transition: { duration: 0.3 },
      }}
      style={{
        transformStyle: "preserve-3d",
        perspective: 1000,
        transform: "translateZ(0)",
      }}
    >
      {children}
    </motion.div>
  );
};
