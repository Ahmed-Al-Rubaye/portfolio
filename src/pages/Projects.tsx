import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ArrowsRightLeftIcon } from "@heroicons/react/20/solid";
import ProjectCarousel from "../components/Projects/ProjectCarousel";
import ProjectDetails from "../components/Projects/ProjectDetails";
import { projects, type ProjectKey } from "../data/projects";

export default function Projects() {
  const { t } = useTranslation();
  const [selectedKey, setSelectedKey] = useState<ProjectKey>(projects[0].key);
  const selected = projects.find((p) => p.key === selectedKey) ?? projects[0];

  return (
    <div className="flex flex-col">
      {/* Top half: carousel */}
      <section className="flex flex-col gap-2">
        <span className="eyebrow">{t("projectsPage.eyebrow")}</span>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="text-4xl font-bold uppercase">{t("projectsPage.title")}</h1>
          <span className="flex items-center gap-2 text-sm tracking-[0.18em] text-indigo-200 uppercase">
            <ArrowsRightLeftIcon className="size-4" />
            <span className="lg:hidden">{t("projectsPage.hintTouch")}</span>
            <span className="hidden lg:inline">{t("projectsPage.hint")}</span>
          </span>
        </div>
        <ProjectCarousel projects={projects} selectedKey={selectedKey} onSelect={setSelectedKey} />
      </section>

      {/* Bottom half: details of the selected project */}
      <section className="mt-6 flex flex-col gap-3">
        <span className="eyebrow">{t("projectsPage.details")}</span>
        <ProjectDetails project={selected} />
      </section>
    </div>
  );
}
