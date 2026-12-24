import { currentExperience } from "@/data/experience";
import { technologyGroups } from "@/data/stack";
import type { ResumeContent } from "@/types/portfolio";

export const resume: ResumeContent = {
  summary:
    "Final-year Computer Science student focused on building complete web and mobile applications from database design to user interface, with practical experience in backend logic, REST APIs, and responsive frontend screens.",
  experience: [currentExperience],
  skillGroups: technologyGroups,
  selectedProjectSlugs: ["selo", "notiva", "readora"],
  downloadUrl: "/resume/Kyaw_Kyaw_Hsan_Resume.pdf",
};
