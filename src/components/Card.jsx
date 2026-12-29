import { motion } from "motion/react";
const Card = ({ style, text, image, containerRef, className = "" }) => {
  return image && !text ? (
    <motion.img
      className={`absolute w-10 md:w-14 cursor-grab ${className}`}
      src={image}
      style={style}
      whileHover={{ scale: 1.05 }}
      drag
      dragConstraints={containerRef}
      dragElastic={1}
    />
  ) : (
    <motion.div
      className="absolute px-5 py-2 text-base md:px-8 md:py-3 md:text-xl text-center rounded-full ring ring-gray-700 font-extralight bg-storm cursor-grab"
      style={style}
      whileHover={{ scale: 1.05 }}
      drag
      dragConstraints={containerRef}
      dragElastic={1}
    >
      {text}
    </motion.div>
  );
};

export default Card;
