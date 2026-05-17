import { motion } from "motion/react";
import { skills } from "@/utils/Skills";

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative overflow-hidden py-24 scroll-mt-32"
    >
      <div className="container-layout">
        {/* SECTION HEADER */}
        <div className="mb-16 flex flex-col gap-4">
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="
              text-3xl
              font-bold
              uppercase
              tracking-[0.3em]
              text-blue-400
            "
          >
            Skills
          </motion.span>
        </div>

        {/* SKILLS GRID */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              whileHover={{
                y: -5,
              }}
              className="
                group
                relative
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-white/5
                p-6
                backdrop-blur-xl
                transition-all
                duration-300
              "
            >
              {/* Hover Glow */}
              <div
                className="
                  absolute
                  inset-0
                  opacity-0
                  transition-opacity
                  duration-300
                  group-hover:opacity-100
                  bg-linear-to-br
                  from-blue-500/10
                  to-cyan-500/5
                "
              />

              <div className="relative z-10">
                <div className="mb-6 flex items-center gap-3">
                  <div
                    className="
                      flex
                      h-12
                      w-12
                      items-center
                      justify-center
                      rounded-2xl
                      border
                    border-blue-500/20
                    bg-blue-500/10
                    text-blue-300
                    "
                  >
                    <skill.icon className="size-6" />
                  </div>

                  <h3
                    className="
                      text-xl
                      font-semibold
                    text-white
                    "
                  >
                    {skill.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-3">
                  {skill.techs.map((tech) => (
                    <div
                      key={tech.name}
                      className="
                        flex
                        items-center
                        gap-2
                        rounded-full
                        border
                      border-blue-500/20
                      bg-blue-500/10
                        px-4
                        py-2
                        text-sm
                        font-medium
                      text-blue-300
                        transition-all
                        duration-300
                      hover:border-blue-400/40
                      hover:bg-blue-500/20
                      hover:text-white
                      "
                    >
                      <tech.icon className="size-4 transition-transform duration-300 group-hover:rotate-12" />

                      <span>{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Skills;
