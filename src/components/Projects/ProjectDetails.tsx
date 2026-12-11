import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import type { Project } from "../../data/projects";

interface ProjectDetailsProps {
  project: Project;
}

export default function ProjectDetails({ project }: ProjectDetailsProps) {
  const { t } = useTranslation();

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
      <article className="clip-cut flex flex-col gap-6 border-t-4 border-amber-600 bg-slate-800 p-5 sm:p-8">
        <h2 className="text-3xl font-bold sm:text-4xl uppercase">{project.name}</h2>

        {project.details ? (
          <>
            <section>
              <SectionTitle>{t("projectsPage.overview")}</SectionTitle>
              <p className="text-lg">{t(`projects.details.${project.key}.overview`)}</p>
            </section>
            <section>
              <SectionTitle>{t("projectsPage.features")}</SectionTitle>
              <ul className="grid gap-x-8 gap-y-3 md:grid-cols-2">
                {t(`projects.details.${project.key}.features`, { returnObjects: true }).map((feature) => (
                  <li key={feature} className="flex gap-3 before:mt-2 before:size-2 before:flex-none before:bg-amber-600">
                    {feature}
                  </li>
                ))}
              </ul>
            </section>
          </>
        ) : (
          <section>
            <SectionTitle>{t("projectsPage.overview")}</SectionTitle>
            <p className="text-lg">{t(`projects.oneLiners.${project.key}`)}</p>
            <p className="mt-3 text-indigo-300">{t("projectsPage.detailsSoon")}</p>
          </section>
        )}
      </article>

      <aside className="clip-cut flex flex-col gap-6 border-t-4 border-amber-600 bg-slate-800 p-5 sm:p-8">
        {project.details && (
          <dl className="flex flex-col gap-4">
            <Fact label={t("projectsPage.role")}>{t(`projects.details.${project.key}.role`)}</Fact>
            <Fact label={t("projectsPage.started")}>{project.details.started}</Fact>
            <Fact label={t("projectsPage.status")}>
              <span className="flex items-center gap-2 before:size-2 before:bg-amber-600">
                {t(`projectsPage.statuses.${project.details.status}`)}
              </span>
            </Fact>
          </dl>
        )}

        <section>
          <SectionTitle>{t("projectsPage.techStack")}</SectionTitle>
          <ul className="flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <li key={tool} className="border-b-2 border-slate-500 bg-slate-900 px-3 py-1 text-indigo-200 uppercase">
                {tool}
              </li>
            ))}
          </ul>
        </section>

        <div className="flex flex-wrap items-center gap-4">
          {project.demoUrl && (
            <a href={project.demoUrl} className="clip-cut bg-amber-600 px-5 py-2 font-bold tracking-wide text-slate-900 uppercase hover:bg-amber-500">
              {t("projectsPage.visitSite")}
            </a>
          )}
          {project.repoUrl ? (
            <a href={project.repoUrl} className="border-b-4 border-amber-600">{t("projectsPage.repository")}</a>
          ) : (
            <span className="text-indigo-300">{t("projectsPage.privateRepository")}</span>
          )}
        </div>
      </aside>
    </div>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return <h3 className="mb-3 text-sm font-bold tracking-[0.18em] text-indigo-300 uppercase">{children}</h3>;
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-b border-slate-600 pb-4">
      <dt className="text-sm font-bold tracking-[0.18em] text-indigo-300 uppercase">{label}</dt>
      <dd className="mt-1">{children}</dd>
    </div>
  );
}
