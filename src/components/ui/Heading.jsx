/* eslint-disable react/prop-types */
import { motion } from "motion/react";

const word = {
  hidden: { y: "110%", rotate: 6 },
  shown: { y: 0, rotate: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

/** Section heading whose words rise into place when it scrolls into view. */
const Heading = ({ children }) => (
  <motion.h2
    className="text-heading"
    initial="hidden"
    whileInView="shown"
    viewport={{ once: true, amount: 0.6 }}
    transition={{ staggerChildren: 0.08 }}
    aria-label={children}
  >
    {children.split(" ").map((text, i) => (
      <span key={i} aria-hidden="true" className="mr-[0.25em] inline-block overflow-hidden pb-[0.15em] align-bottom last:mr-0">
        <motion.span variants={word} className="inline-block origin-bottom-left">
          {text}
        </motion.span>
      </span>
    ))}
  </motion.h2>
);

export default Heading;
