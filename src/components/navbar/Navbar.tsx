// import { navItems } from "@/utils/NavItem";
// import { useState } from "react";
// import { AnimatePresence, motion } from "motion/react";
// import { Button } from "../ui/button";
// import { Menu, X } from "lucide-react";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const changeOpen = () => {
//     setIsOpen((prev) => !prev);
//   };
//   return (
//     <>
//       <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-black/30 backdrop-blur-xl">
//         <div className="container-layout flex h-16  items-center justify-between">
//           <a
//             href="#home"
//             className="group relative text-lg font-semibold tracking-wide text-white"
//           >
//             <span className="uppercase bg-linear-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent transition-all duration-300 group-hover:opacity-80">
//               Watcharit
//             </span>

//             <span className="absolute -bottom-1 left-0 h-px w-0 bg-linear-to-r from-blue-400 to-cyan-300 transition-all duration-300 group-hover:w-full" />
//           </a>

//           <nav className="hidden items-center gap-8 md:flex">
//             {navItems.map((item) => (
//               <a
//                 key={item.label}
//                 href={item.href}
//                 className="relative text-sm font-medium text-zinc-300 transition-colors duration-300 hover:text-blue-400"
//               >
//                 {item.label}
//               </a>
//             ))}
//           </nav>

//           <Button
//             onClick={changeOpen}
//             className="rounded-lg border border-white/10 bg-white/5 p-2 text-white transition-all duration-300 hover:border-blue-400/40 hover:bg-blue-500/10 md:hidden"
//           >
//             <AnimatePresence mode="wait">
//               {isOpen ? (
//                 <motion.div
//                   key="x"
//                   initial={{ rotate: -90, opacity: 0 }}
//                   animate={{ rotate: 0, opacity: 1 }}
//                   exit={{ rotate: 90, opacity: 0 }}
//                   transition={{
//                     duration: 0.2,
//                   }}
//                 >
//                   <X className="size-5" />
//                 </motion.div>
//               ) : (
//                 <motion.div
//                   key="menu"
//                   initial={{ rotate: 90, opacity: 0 }}
//                   animate={{ rotate: 0, opacity: 1 }}
//                   exit={{ rotate: -90, opacity: 0 }}
//                   transition={{
//                     duration: 0.2,
//                   }}
//                 >
//                   <Menu className="size-5" />
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </Button>
//         </div>
//       </header>

//       <AnimatePresence>
//         {isOpen && (
//           <motion.div
//             initial={{ y: -400 }}
//             animate={{ y: 0 }}
//             exit={{ y: -400 }}
//             transition={{
//               type: "spring",
//               stiffness: 260,
//               damping: 25,
//             }}
//             className="fixed z-40 left-1/2 top-16 w-[95%] -translate-x-1/2 rounded-xl border-b border-white/10 bg-black/95 backdrop-blur-xl md:hidden"
//           >
//             <div className="flex flex-col gap-2 px-6 py-6">
//               {navItems.map((item) => (
//                 <a
//                   key={item.label}
//                   href={item.href}
//                   onClick={() => setIsOpen(false)}
//                   className="rounded-xl border border-transparent px-4 py-3 text-sm font-medium text-zinc-300 transition-all duration-300 hover:border-blue-500/20 hover:bg-blue-500/10 hover:text-blue-300"
//                 >
//                   {item.label}
//                 </a>
//               ))}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// };
// export default Navbar;

import { navItems } from "@/utils/NavItem";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "../ui/button";
import { Menu, X } from "lucide-react";

type NavbarProps = {
  onNavigate: (id: string) => void;
};

const Navbar = ({ onNavigate }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavigate = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-black/30 backdrop-blur-xl">
        <div className="container-layout flex h-16 items-center justify-between">
          <a
            href="#home"
            className="group relative text-lg font-semibold tracking-wide text-white"
          >
            <span className="uppercase bg-linear-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent transition-all duration-300 group-hover:opacity-80">
              Watcharit
            </span>

            <span className="absolute -bottom-1 left-0 h-px w-0 bg-linear-to-r from-blue-400 to-cyan-300 transition-all duration-300 group-hover:w-full" />
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate(item.href.replace("#", ""));
                }}
                className="text-sm font-medium text-zinc-300 transition-colors hover:text-blue-400"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <Button
            onClick={() => setIsOpen((prev) => !prev)}
            className="md:hidden"
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="x"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                >
                  <X className="size-5" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                >
                  <Menu className="size-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </Button>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: -400 }}
            animate={{ y: 0 }}
            exit={{ y: -400 }}
            transition={{ type: "spring", stiffness: 260, damping: 25 }}
            className="fixed left-1/2 top-16 z-40 w-[95%] -translate-x-1/2 rounded-xl border-b border-white/10 bg-black/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-2 px-6 py-6">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(item.href.replace("#", ""));
                  }}
                  className="rounded-xl border border-transparent px-4 py-3 text-sm font-medium text-zinc-300 transition-all hover:border-blue-500/20 hover:bg-blue-500/10 hover:text-blue-300"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
