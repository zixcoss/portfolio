type Project = {
  title: string;
  description: string;
  images: string[];
};

export const projects: { year: string; items: Project[] }[] = [
  {
    year: "2025",
    items: [
      {
        title: "ACMA - Automatic News Tracking and Analysis Project",
        description:
          "มีส่วนร่วมในการพัฒนา API สำหรับดึงข้อมูล ประมวลผล และจัดเก็บข้อมูลลงฐานข้อมูล",
        images: [],
      },
      {
        title:
          "DONKI - Space and service procurement system for organizing events",
        description:
          "ออกแบบ UX/UI ด้วย Figma และมีส่วนร่วมในการพัฒนา API สำหรับจัดการผู้ใช้งาน สิทธิ์การเข้าถึงภายในระบบ และจัดการข้อมูลพื้นที่",
        images: [],
      },
      {
        title: "SCGP - AI Supplies Suggestion Project",
        description: "มีส่วนร่วมในการพัฒนา API สำหรับส่งออกเอกสารภายในระบบ",
        images: [],
      },
    ],
  },

  {
    year: "2024",
    items: [
      {
        title: "Automatic Garbage Bin Robot for Physical Disability",
        description:
          "พัฒนาหุ่นยนต์ถังขยะอัตโนมัติที่รองรับการสั่งงานด้วยเสียงและท่าทางมือ พร้อมพัฒนาระบบเว็บไซต์สำหรับแสดงข้อมูลและติดตามสถานะการทำงานของหุ่นยนต์",
        images: [
          "https://res.cloudinary.com/dekn3frz6/image/upload/v1779038506/Screenshot_2026-05-18_000130_mv8nfv.png",
        ],
      },
      {
        title: "TESA Top Gun Rally #18",
        description:
          "พัฒนาระบบ Backend ที่รองรับการเชื่อมต่อและขยายการทำงานระหว่างอุปกรณ์ฮาร์ดแวร์ผ่าน WebSocket",
        images: [],
      },
    ],
  },

  {
    year: "2023",
    items: [
      {
        title: "TESA Top Gun Rally #17",
        description:
          "รับผิดชอบการวิเคราะห์และประมวลผลข้อมูลด้วย MATLAB เพื่อนำข้อมูลทางสถิติมาใช้ในการคาดการณ์ผลลัพธ์",
        images: [],
      },
      {
        title: "Mini Project Pokedata Mobile",
        description:
          "พัฒนาแอปพลิเคชันสำหรับแสดงข้อมูลโปเกม่อนและรองรับการโพสต์ข้อมูลผ่านภายในแอปพลิเคชัน",
        images: [
          "https://res.cloudinary.com/dekn3frz6/image/upload/v1779038604/Screenshot_2026-05-17_234851_ryotf4.png",
          "https://res.cloudinary.com/dekn3frz6/image/upload/v1779038605/Screenshot_2026-05-17_234919_c5cyix.png",
          "https://res.cloudinary.com/dekn3frz6/image/upload/v1779038606/Screenshot_2026-05-17_234937_e0d5vo.png",
          "https://res.cloudinary.com/dekn3frz6/image/upload/v1779038606/Screenshot_2026-05-17_235143_us1jql.png",
          "https://res.cloudinary.com/dekn3frz6/image/upload/v1779038607/Screenshot_2026-05-17_235200_e2ch3w.png",
          "https://res.cloudinary.com/dekn3frz6/image/upload/v1779038607/Screenshot_2026-05-17_235215_lv9egd.png",
          "https://res.cloudinary.com/dekn3frz6/image/upload/v1779038608/Screenshot_2026-05-17_235239_crmxmr.png",
          "https://res.cloudinary.com/dekn3frz6/image/upload/v1779038609/Screenshot_2026-05-17_235251_eabwwn.png",
          "https://res.cloudinary.com/dekn3frz6/image/upload/v1779038610/Screenshot_2026-05-17_235309_nz0aeg.png",
          "https://res.cloudinary.com/dekn3frz6/image/upload/v1779038611/Screenshot_2026-05-17_235319_nelu6u.png",
          "https://res.cloudinary.com/dekn3frz6/image/upload/v1779038612/Screenshot_2026-05-17_235338_bjee11.png",
          "https://res.cloudinary.com/dekn3frz6/image/upload/v1779038613/Screenshot_2026-05-17_235353_nxhfwl.png",
          "https://res.cloudinary.com/dekn3frz6/image/upload/v1779038614/Screenshot_2026-05-17_235413_oa7owa.png",
          "https://res.cloudinary.com/dekn3frz6/image/upload/v1779038614/Screenshot_2026-05-17_235459_wequtx.png",
        ],
      },
    ],
  },
];
