import { Code2, Database, Monitor, Server, Wrench } from "lucide-react";
import {
  SiC,
  SiCplusplus,
  SiJavascript,
  SiDart,
  SiPython,
  SiSpringboot,
  SiDotnet,
  SiReact,
  SiTailwindcss,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiDocker,
  SiPostman,
  SiDbeaver,
  SiFigma,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { TbBrandCSharp } from "react-icons/tb";
import type { IconType } from "react-icons";

type Tech = {
  name: string;
  icon: IconType;
};

export const skills: { title: string; icon: IconType; techs: Tech[] }[] = [
  {
    title: "Programming Languages",
    icon: Code2,
    techs: [
      {
        name: "C",
        icon: SiC,
      },
      {
        name: "C++",
        icon: SiCplusplus,
      },
      {
        name: "C#",
        icon: TbBrandCSharp,
      },
      {
        name: "Java",
        icon: FaJava,
      },
      {
        name: "JavaScript",
        icon: SiJavascript,
      },
      {
        name: "Dart",
        icon: SiDart,
      },
      {
        name: "Python",
        icon: SiPython,
      },
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    techs: [
      {
        name: "Java Spring Boot",
        icon: SiSpringboot,
      },
      {
        name: "C# .NET",
        icon: SiDotnet,
      },
    ],
  },
  {
    title: "Frontend Development",
    icon: Monitor,
    techs: [
      {
        name: "ReactJS",
        icon: SiReact,
      },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
      },
    ],
  },
  {
    title: "Databases",
    icon: Database,
    techs: [
      {
        name: "MySQL",
        icon: SiMysql,
      },
      {
        name: "PostgreSQL",
        icon: SiPostgresql,
      },
      {
        name: "MongoDB",
        icon: SiMongodb,
      },
      {
        name: "Redis",
        icon: SiRedis,
      },
    ],
  },
  {
    title: "Tools & Technologies",
    icon: Wrench,
    techs: [
      {
        name: "Docker",
        icon: SiDocker,
      },
      {
        name: "Postman",
        icon: SiPostman,
      },
      {
        name: "DBeaver",
        icon: SiDbeaver,
      },
      {
        name: "Figma",
        icon: SiFigma,
      },
    ],
  },
];
