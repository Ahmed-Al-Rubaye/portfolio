import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ArrowsRightLeftIcon } from "@heroicons/react/20/solid";
import ProjectCarousel from "../components/Projects/ProjectCarousel";
import { projects, type ProjectKey } from "../data/projects";

export default function Projects() {
  const { t } = useTranslation();
  const [selectedKey, setSelectedKey] = useState<ProjectKey | null>(null);
  const selectedIndex = projects.findIndex((p) => p.key === selectedKey);
  const selected = selectedIndex >= 0 ? projects[selectedIndex] : null;

  return (
    <div className="flex flex-col">
      {/* Top half: carousel */}
      <section className="flex flex-col gap-2">
        <span className="eyebrow">{t("projectsPage.eyebrow")}</span>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="text-4xl font-bold uppercase">{t("projectsPage.title")}</h1>
          <span className="flex items-center gap-2 text-sm tracking-[0.18em] text-indigo-200 uppercase">
            <ArrowsRightLeftIcon className="size-4" />
            {t("projectsPage.hint")}
          </span>
        </div>
        <ProjectCarousel projects={projects} selectedKey={selectedKey} onSelect={setSelectedKey} />
      </section>

      {/* Bottom half: reserved for project details */}
      <section className="mt-6 flex flex-col gap-3">
        <span className="eyebrow">{t("projectsPage.briefing")}</span>
        <div className="clip-cut flex min-h-96 items-center justify-center border-t-4 border-amber-600 bg-slate-800/60 p-8 text-center">
          {selected ? (
            <div className="flex flex-col items-center gap-2">
              <span className="text-sm tracking-[0.18em] text-indigo-200 uppercase">
                {t("projectsPage.selected", { num: String(selectedIndex + 1).padStart(2, "0") })}
              </span>
              <span className="text-4xl font-bold uppercase">{selected.name}</span>
              <span className="text-indigo-300">{t("projectsPage.detailsSoon")}</span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <span className="text-2xl font-bold uppercase">{t("projectsPage.noSelection")}</span>
              <span className="text-indigo-300">{t("projectsPage.noSelectionHint")}</span>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
