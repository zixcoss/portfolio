import { motion } from "motion/react";
import { Mail, Phone } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 scroll-mt-32"
    >
      <div className="container-layout">
        {/* HEADER */}
        <div className="mb-16 flex flex-col gap-4">
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold uppercase tracking-[0.3em] text-blue-400"
          >
            Contact
          </motion.span>

          <p className="max-w-2xl text-zinc-400 leading-7 font-thai">
            หากคุณสนใจร่วมงาน พูดคุยเกี่ยวกับโปรเจกต์ หรือโอกาสในการพัฒนา
            สามารถติดต่อผมได้ผ่านช่องทางด้านล่างครับ
          </p>
        </div>

        {/* CONTACT CARDS */}
        <div className="grid gap-6 md:grid-cols-3">
          {/* EMAIL */}
          <motion.a
            href="mailto:watcharit64@gmail.com"
            whileHover={{ y: -6 }}
            className="
              group
              relative
              rounded-3xl
              border
              border-white/10
              bg-white/5
              p-6
              backdrop-blur-xl
              transition-all
            "
          >
            <Mail className="mb-4 size-6 text-blue-400" />

            <h3 className="text-lg font-semibold text-white">Email</h3>

            <p className="mt-2 text-sm text-zinc-400">watcharit64@gmail.com</p>

            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-linear-to-br from-blue-500/10 to-cyan-500/5 rounded-3xl" />
          </motion.a>

          {/* GITHUB */}
          <motion.a
            href="https://github.com/zixcoss"
            target="_blank"
            whileHover={{ y: -6 }}
            className="
              group
              relative
              rounded-3xl
              border
              border-white/10
              bg-white/5
              p-6
              backdrop-blur-xl
              transition-all
            "
          >
            <FaGithub className="mb-4 size-6 text-blue-400" />

            <h3 className="text-lg font-semibold text-white">GitHub</h3>

            <p className="mt-2 text-sm text-zinc-400">github.com/zixcoss</p>

            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-linear-to-br from-blue-500/10 to-cyan-500/5 rounded-3xl" />
          </motion.a>

          {/* phone */}
          <motion.div
            whileHover={{ y: -6 }}
            className="
              group
              relative
              rounded-3xl
              border
              border-white/10
              bg-white/5
              p-6
              backdrop-blur-xl
              transition-all
            "
          >
            <Phone className="mb-4 size-6 text-blue-400" />

            <h3 className="text-lg font-semibold text-white">Phone</h3>

            <p className="mt-2 text-sm text-zinc-400">+66 94 117 4650</p>

            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-linear-to-br from-blue-500/10 to-cyan-500/5 rounded-3xl" />
          </motion.div>
        </div>

        {/* FOOTER NOTE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center text-sm text-zinc-500"
        >
          © {new Date().getFullYear()} Watcharit Taneesat — All rights reserved
        </motion.div>
      </div>
    </section>
  );
};
export default Contact;
