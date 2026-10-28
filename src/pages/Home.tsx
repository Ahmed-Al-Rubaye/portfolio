import { useTranslation } from "react-i18next";
import Hero from "../components/Home/Hero";
import FeaturedProjects from "../components/Home/FeaturedProjects";
import FeaturedSkills from "../components/Home/FeaturedSkills";
export default function Home(){
  const {t} = useTranslation();
  return(
    <div>
      <span className="eyebrow">{t("home.p1")}</span>
      <Hero />

      <span className="eyebrow mt-8">Select stage</span>
      <FeaturedProjects />

      <span className="eyebrow mt-8">Inventory</span>
      <FeaturedSkills />
    </div>
  )
}