import { motion } from "motion/react";
import { TypeAnimation } from "react-type-animation";
import { helloWord } from "@/utils/Hello";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6"
    >
      <div className="absolute inset-0 z-10 mx-auto">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-0 left-1/2 h-[450px] w-[450px] xl:h-[600px] xl:w-[600px] -translate-x-1/2 rounded-full bg-blue-500/30 blur-[120px]"
        />

        <motion.div
          animate={{
            y: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-0 right-0 h-[320px] w-[320px] xl:h-[420px] xl:w-[420px] rounded-full bg-cyan-500/20 blur-[140px]"
        />
      </div>

      <div className="container-layout flex flex-col">
        <div className="flex gap-2 flex-col justify-start items-start mb-4 md:flex-row md:items-center">
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-2xl font-bold font-thai bg-linear-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent md:text-5xl xl:text-6xl"
          >
            สวัสดีครับ!
          </motion.span>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex min-w-[40%] items-center gap-1"
          >
            <TypeAnimation
              sequence={helloWord.flatMap((item) => [
                item.sentence,
                item.duration,
              ])}
              speed={60}
              repeat={Infinity}
              cursor={false}
              className="text-2xl font-bold font-thai text-white md:text-5xl xl:text-6xl"
            />

            <motion.span
              animate={{
                backgroundColor: ["#60a5fa", "#050816", "#60a5fa"],
              }}
              transition={{
                repeat: Infinity,
                duration: 0.5,
              }}
              className="h-7 w-3 shadow-[0_0_12px_rgba(96,165,250,1)] md:h-10 md:w-5"
            />
          </motion.div>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-4xl text-xl font-bold leading-tight text-blue-400 md:text-3xl xl:text-4xl"
        >
          Backend Developer
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 max-w-2xl font-thai text-base leading-8 text-zinc-400 md:text-lg xl:text-xl"
        >
          ผมเป็น Backend Developer ที่อยากพัฒนาตัวเองให้กลายเป็น Full Stack
          Developer ในอนาคตครับ
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-20 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 md:bottom-30"
        >
          <span className="text-xs uppercase tracking-[0.15em] leading-6 font-thai text-zinc-500 text-center">
            ลองเลื่อนดูผลงานของผมสิครับ
          </span>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{
              repeat: Infinity,
              duration: 1.5,
            }}
            className="h-10 w-6 rounded-full border border-white/10 p-1"
          >
            <div className="h-2 w-2 rounded-full bg-blue-400" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
export default Hero;
