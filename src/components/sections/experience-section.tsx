import { motion } from "motion/react";

export default function WorkExperience() {
  const stats = [
    {
      id: 1,
      num: 10,
      label1: "+",
      label2: "Projects Completed",
    },
    {
      id: 2,
      num: 4,
      label1: "+",
      label2: "Years of Experience",
    },
    {
      id: 3,
      num: 5,
      label1: "+",
      label2: "Awards Won",
    },
    {
      id: 4,
      num: 7,
      label1: "+",
      label2: "Happy Clients",
    },
  ];

  return (
    <section className="relative text-white/90 bg-black/90">
      <div className=" container pb-10 border-x border-white/10">
        <div className=" left-0 w-full absolute border-b border-white/10"></div>
        <div className=" py-5">
          <motion.h2
            data-cursor-hover
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-fit uppercase text-xl sm:text-2xl md:text-3xl font-extrabold"
          >
            Work Experience
          </motion.h2>
        </div>

        <div className=" left-0 w-full absolute border-b border-white/10"></div>

        <div className=" py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 sm:gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center md:justify-start gap-4"
              >
                <span className="text-white/90 text-5xl md:text-7xl lg:text-[5rem] 2xl:text-8xl font-bold tracking-tighter leading-none">
                  {stat.num}
                </span>
                <div className="flex flex-col text-white/70  font-bold leading-tight uppercase text-xs md:text-sm">
                  {stat.label1 && <span className="text-white/90 ">{stat.label1}</span>}
                  <span className="whitespace-pre-line">{stat.label2}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        <div className=" left-0 w-full absolute border-b border-white/10"></div>
      </div>
    </section>
  );
}
