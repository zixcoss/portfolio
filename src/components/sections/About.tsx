import { motion } from "motion/react";

const About = () => {
  return (
    <section id="about" className="relative overflow-hidden py-24">
      <div className="container-layout">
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
            About Me
          </motion.span>
        </div>

        <div className="flex">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p
              className="
                font-thai
                text-base
                leading-8
                text-zinc-400
                md:text-lg
              "
            >
              ผมเป็นนักศึกษาจบใหม่สาขาวิศวกรรมคอมพิวเตอร์ที่มีประสบการณ์ด้านการพัฒนาโปรแกรมจากการฝึกงานและการแข่งขันด้านการเขียนโปรแกรม
              มีความสนใจด้าน Backend Development การจัดการข้อมูล
              และการพัฒนาเว็บแอปพลิเคชัน พร้อมเรียนรู้เทคโนโลยีใหม่ ๆ
              และพัฒนาทักษะทั้ง Frontend และ Backend เพื่อเติบโตเป็น Full Stack
              Developer
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
export default About;
