import { useState } from "react";
import { motion, useAnimationFrame, useMotionValue, useTransform, wrap } from "motion/react";

interface RowProps {
  items: string[];
  direction?: "left" | "right";
  speed?: number; // Percentage per second
}

function MarqueeRow({ items, direction = "left", speed = 10 }: RowProps) {
  const [isHovered, setIsHovered] = useState(false);
  const baseX = useMotionValue(0);

  // Wrap baseX seamlessly between -50% and 0%
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    // Stop updating position while this row is hovered
    if (isHovered) return;

    const moveBy = (direction === "left" ? -1 : 1) * speed * (delta / 1000);
    baseX.set(baseX.get() + moveBy);
  });

  // Duplicate items enough times to cover wide viewports seamlessly
  const repeatedItems = [...items, ...items, ...items, ...items];

  return (
    <div
      className="flex overflow-hidden whitespace-nowrap select-none py-2 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div className="flex shrink-0 gap-8 pr-8" style={{ x }}>
        {repeatedItems.map((text, idx) => (
          <span
            key={idx}
            className=" text-gray-900 text-2xl md:text-5xl font-bold uppercase tracking-tight transition-opacity opacity-50 hover:opacity-100 duration-300"
          >
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function SkillSection() {
  const rows = [
    {
      items: ["Interactive", "Frontend", "React", "UI/UX"],
      direction: "right" as const,
      speed: 2,
    },
  ];

  return (
    <div className="w-full overflow-hidden py-12">
      {rows.map((row, index) => (
        <MarqueeRow key={index} items={row.items} direction={row.direction} speed={row.speed} />
      ))}
    </div>
  );
}
