import { currentExperience } from "@/data/experience";
import { technologyGroups } from "@/data/stack";
import type { ResumeContent } from "@/types/portfolio";

export const resume: ResumeContent = {
  summary:
    "Full-stack developer and final-year Computer Science student with experience in Next.js, React, Express, and MySQL, alongside project work in Spring Boot, PostgreSQL, and React Native.",
  experience: [currentExperience],
  skillGroups: technologyGroups,
  selectedProjectSlugs: ["selo", "notiva", "readora", "quickseat"],
  downloadUrl: "/resume/Kyaw_Kyaw_Hsan_Resume.pdf",
};
