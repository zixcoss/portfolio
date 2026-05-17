// import { motion } from "motion/react";
// import { projects } from "@/utils/Projects";
// import { useEffect, useState } from "react";
// import { Card, CardContent } from "@/components/ui/card";
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
//   CarouselNext,
//   CarouselPrevious,
// } from "@/components/ui/carousel";

// const Projects = () => {
//   const [selectedImage, setSelectedImage] = useState<string | null>(null);

//   // ESC to close lightbox
//   useEffect(() => {
//     const handler = (e: KeyboardEvent) => {
//       if (e.key === "Escape") setSelectedImage(null);
//     };

//     window.addEventListener("keydown", handler);
//     return () => window.removeEventListener("keydown", handler);
//   }, []);

//   return (
//     <section id="projects" className="relative py-24 scroll-mt-32">
//       <div className="container-layout">
//         {/* HEADER */}
//         <div className="mb-16 flex flex-col gap-4">
//           <motion.span
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             className="text-3xl font-bold uppercase tracking-[0.3em] text-blue-400"
//           >
//             Projects
//           </motion.span>
//         </div>

//         {/* CONTENT */}
//         <div className="space-y-20">
//           {projects.map((group) => (
//             <div
//               key={group.year}
//               className="grid grid-cols-1 lg:grid-cols-12 gap-10"
//             >
//               {/* LEFT - YEAR */}
//               <div className="lg:col-span-3">
//                 <div className="sticky top-32">
//                   <h2 className="text-4xl font-bold text-blue-400 tracking-widest">
//                     {group.year}
//                   </h2>

//                   <div className="mt-4 h-px w-16 bg-blue-500/30" />
//                 </div>
//               </div>

//               {/* RIGHT - PROJECTS */}
//               <div className="lg:col-span-9 space-y-6">
//                 <div className="flex flex-col gap-6">
//                   {group.items.map((project) => (
//                     <div
//                       key={project.title}
//                       className="
//                 group
//                 relative
//                 overflow-hidden
//                 rounded-3xl
//                 border
//                 border-white/10
//                 bg-white/5
//                 backdrop-blur-xl
//                 transition-all
//                 duration-300
//                 hover:-translate-y-2
//               "
//                     >
//                       {/* CONTENT */}
//                       <div className="p-6 space-y-3">
//                         <h3 className="text-lg font-semibold text-white">
//                           {project.title}
//                         </h3>

//                         <p className="text-sm font-thai text-zinc-400 leading-7">
//                           {project.description}
//                         </p>
//                       </div>

//                       {/* IMAGE */}

//                       {project.images?.length > 0 && (
//                         <Carousel className="mx-auto w-full max-w-[12rem] sm:max-w-xs md:max-w-sm">
//                           <CarouselContent className="-ml-1">
//                             {project.images.map((img) => (
//                               <CarouselItem key={img}>
//                                 <div className="p-1">
//                                   <img src={img} alt={project.title} />
//                                 </div>
//                               </CarouselItem>
//                             ))}
//                           </CarouselContent>
//                           <CarouselPrevious />
//                           <CarouselNext />
//                         </Carousel>
//                       )}

//                       {/* glow */}
//                       <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-linear-to-br from-blue-500/10 to-cyan-500/5 rounded-3xl" />
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };
// export default Projects;

import { motion, AnimatePresence } from "motion/react";
import { projects } from "@/utils/Projects";
import { useEffect, useState } from "react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

// กำหนด Type ของ Lightbox State ให้ชัดเจน
interface LightboxState {
  images: string[];
  index: number;
}

const Projects = () => {
  // เปลี่ยน State มาเก็บทั้งก้อนอาร์เรย์รูปภาพ และ Index เริ่มต้น
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  // ESC close lightbox
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <section id="projects" className="relative py-24 scroll-mt-32">
      <div className="container-layout">
        {/* HEADER */}
        <div className="mb-16 flex flex-col gap-4">
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold uppercase tracking-[0.3em] text-blue-400"
          >
            Projects
          </motion.span>
        </div>

        {/* CONTENT */}
        <div className="space-y-20">
          {projects.map((group) => (
            <div
              key={group.year}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10"
            >
              {/* YEAR */}
              <div className="lg:col-span-3">
                <div className="sticky top-32">
                  <h2 className="text-4xl font-bold text-blue-400 tracking-widest">
                    {group.year}
                  </h2>
                  <div className="mt-4 h-px w-16 bg-blue-500/30"></div>
                </div>
              </div>

              {/* PROJECTS */}
              <div className="lg:col-span-9 space-y-6">
                {group.items.map((project) => (
                  <div
                    key={project.title}
                    className="
                      group relative overflow-hidden rounded-3xl
                      border border-white/10 bg-white/5
                      backdrop-blur-xl transition-all duration-300
                      hover:-translate-y-2
                    "
                  >
                    {/* CONTENT */}
                    <div className="p-6 space-y-3">
                      <h3 className="text-lg font-semibold text-white">
                        {project.title}
                      </h3>

                      <p className="text-sm font-thai text-zinc-400 leading-7">
                        {project.description}
                      </p>
                    </div>

                    {/* IMAGE LOGIC */}
                    {project.images?.length > 0 && (
                      <div className="px-6 pb-6 relative z-10">
                        {/* 1 IMAGE */}
                        {project.images.length === 1 && (
                          <div className="flex w-full justify-center">
                            <img
                              src={project.images[0]}
                              alt={project.title}
                              className="h-64 aspect-video object-cover rounded-xl cursor-pointer hover:scale-[1.02] transition-transform duration-500"
                              // ส่งรูปเดี่ยวเข้าไปเป็นอาร์เรย์ที่มีสมาชิกตัวเดียว และ index = 0
                              onClick={() =>
                                setLightbox({
                                  images: [project.images[0]],
                                  index: 0,
                                })
                              }
                            />
                          </div>
                        )}

                        {/* MULTIPLE IMAGES = CAROUSEL */}
                        {project.images.length > 1 && (
                          <Carousel className="w-full max-w-[455px] mx-auto relative group/carousel">
                            <CarouselContent>
                              {project.images.map((img, index) => (
                                <CarouselItem key={img}>
                                  <img
                                    src={img}
                                    alt={`${project.title} - ${index + 1}`}
                                    className="w-full h-64 object-cover rounded-xl cursor-pointer hover:opacity-95 transition-opacity"
                                    // ส่งรูปทั้งหมดของโปรเจกต์นี้ และตำแหน่ง Index ที่กด
                                    onClick={() =>
                                      setLightbox({
                                        images: project.images,
                                        index,
                                      })
                                    }
                                  />
                                </CarouselItem>
                              ))}
                            </CarouselContent>

                            <CarouselPrevious className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 bg-black/60 hover:bg-black/90 text-white border-none md:opacity-0 group-hover/carousel:opacity-100 transition-all z-30" />
                            <CarouselNext className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 bg-black/60 hover:bg-black/90 text-white border-none md:opacity-0 group-hover/carousel:opacity-100 transition-all z-30" />
                          </Carousel>
                        )}
                      </div>
                    )}

                    {/* glow overlay */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-linear-to-br from-blue-500/10 to-cyan-500/5 rounded-3xl pointer-events-none" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* LIGHTBOX MODE (ปรับเป็น CAROUSEL เต็มจอ) */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[999] flex items-center justify-center bg-black/95 backdrop-blur-md cursor-zoom-out"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            {/* ปุ่มปิดมุมขวาบน */}
            <button
              className="absolute top-6 right-6 text-white text-3xl hover:opacity-70 transition z-50 cursor-pointer"
              onClick={() => setLightbox(null)}
            >
              &times;
            </button>

            {/* 
              ตัวคลุมสไลด์เต็มจอ: 
              - ใส่ key={lightbox.images.join()} เพื่อบังคับให้ Carousel รีเซ็ตสเตตใหม่ทุกครั้งที่เปิดคนละโปรเจกต์
              - ใช้ opts={{ startIndex: lightbox.index }} เพื่อเปิดมาเจารูปที่เลือกทันที
            */}
            <div
              className="w-full max-w-5xl px-12 relative"
              onClick={(e) => e.stopPropagation()} // กันไม่ให้ปิด Lightbox ตอนกดปุ่มหรือกดในบริเวณสไลด์
            >
              <Carousel
                key={lightbox.images.join(",")}
                opts={{ startIndex: lightbox.index }}
                className="w-full"
              >
                <CarouselContent>
                  {lightbox.images.map((img, idx) => (
                    <CarouselItem
                      key={img}
                      className="flex items-center justify-center h-[80vh]"
                    >
                      <motion.img
                        src={img}
                        alt={`Fullscreen view ${idx + 1}`}
                        className="max-h-full max-w-full rounded-xl object-contain shadow-2xl border border-white/5"
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.95, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      />
                    </CarouselItem>
                  ))}
                </CarouselContent>

                {/* แสดงปุ่มลูกศรเฉพาะเมื่อโปรเจกต์นั้นมีรูปมากกว่า 1 รูป */}
                {lightbox.images.length > 1 && (
                  <>
                    <CarouselPrevious className="absolute -left-4 top-1/2 -translate-y-1/2 h-12 w-12 bg-black/30 hover:bg-black/20 text-black border-white/20 z-50 cursor-pointer" />
                    <CarouselNext className="absolute -right-4 top-1/2 -translate-y-1/2 h-12 w-12 bg-black/30 hover:bg-black/20 text-black border-white/20 z-50 cursor-pointer" />
                  </>
                )}
              </Carousel>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
