import { ArrowRightIcon } from "@heroicons/react/20/solid";
import { useTranslation } from "react-i18next";
import FeaturedProject from "./FeaturedProject";
import { projects } from "../../data/projects";

export default function FeaturedProjects() {
  const {t} = useTranslation();
  return(
    <section>
      <div className="flex flex-row flex-wrap justify-between items-center gap-y-2">
        <h2 className="text-3xl font-bold uppercase">{t("home.ftrdProjs")}</h2>
        <a className="border-b-amber-600 border-b-4 text-sm" href="/projects">{t("home.viewAllProjectsBtn")} <ArrowRightIcon className="size-4 inline" /></a>
      </div>
      <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((proj, index) => (
          <FeaturedProject key={proj.key} name={proj.name} number={index + 1} oneLiner={t(`projects.oneLiners.${proj.key}`)} tools={proj.tools} repoUrl={proj.repoUrl} demoUrl={proj.demoUrl}/>
        ))}
      </div>
    </section>
  )
}