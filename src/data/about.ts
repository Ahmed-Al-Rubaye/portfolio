export const contactLinks = {
  email: "mailto:ahmed.alrubaye06@proton.me",
  github: "https://github.com/Ahmed-Al-Rubaye",
  linkedin: "https://www.linkedin.com/in/ahmed-al-rubaye-b5a15a213/",
} as const;

export const cvs = [
  { lang: "en", label: "English", file: "/Ahmed_Al-Rubaye_CV_EN.pdf" },
  { lang: "nl", label: "Nederlands", file: "/AhmedAlRubaye_CV_NL.pdf" },
] as const;

// Titles and descriptions are translated: aboutPage.jobs.<key> and aboutPage.studies.<key>
export const jobs = [
  { key: "everloop", company: "Everloop", period: "2024 – 2026" },
  { key: "omp", company: "OMP", period: "2023" },
] as const;

export const studies = [
  { key: "pxl", period: "2020 – 2023" },
] as const;
