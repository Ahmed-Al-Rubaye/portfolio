import { useTranslation } from "react-i18next";
import Hero from "../components/Home/Hero";
import FeaturedProjects from "../components/Home/FeaturedProjects";
export default function Home(){
  const {t} = useTranslation();
  return(
    <div>
      <span className="eyebrow">{t("home.p1")}</span>
      <Hero />

      <span className="eyebrow mt-6">Select stage</span>
      <FeaturedProjects />
    </div>
  )
}