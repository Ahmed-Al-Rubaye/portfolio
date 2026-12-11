import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { PlayIcon } from "@heroicons/react/20/solid";
import CvDownload from "../components/About/CvDownload";
import { contactLinks, jobs, studies } from "../data/about";

const panel = "clip-cut border-t-4 border-amber-600 bg-slate-800 px-5 sm:px-7";

export default function About() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-12">
      <section className="grid items-start gap-8 lg:grid-cols-[2fr_1fr] lg:gap-12">
        <div className="flex flex-col gap-5">
          <span className="eyebrow">{t("aboutPage.eyebrow")}</span>
          <h1 className="text-4xl font-bold uppercase sm:text-5xl">
            {t("aboutPage.title")}
            <span className="mt-1 block text-2xl text-amber-600 sm:text-3xl">{t("aboutPage.subtitle")}</span>
          </h1>
          <p className="max-w-[62ch] text-xl">{t("aboutPage.intro")}</p>
          <p className="max-w-[66ch] text-lg text-indigo-200">{t("aboutPage.projects")}</p>
          <p className="max-w-[66ch] text-lg text-indigo-200">{t("aboutPage.interests")}</p>
        </div>

        <aside className={`${panel} flex flex-col gap-5 py-6`}>
          <img src="/ahmed.jpg" alt="Ahmed Al-Rubaye" width={528} height={396} className="w-full" />
          <dl>
            <Fact label={t("aboutPage.basedIn")}>{t("aboutPage.location")}</Fact>
            <Fact label={t("aboutPage.languagesLabel")}>{t("aboutPage.languages")}</Fact>
            <Fact label={t("aboutPage.lookingForLabel")}>{t("aboutPage.lookingFor")}</Fact>
            <Fact label={t("aboutPage.statusLabel")}>
              <span className="flex items-center gap-2 before:size-2 before:bg-amber-600">{t("home.openToWork")}</span>
            </Fact>
          </dl>
          <CvDownload />
        </aside>
      </section>

      <div className="grid items-start gap-10 lg:grid-cols-[2fr_1fr] lg:gap-12">
        <section className="flex flex-col gap-4">
          <h2 className="text-3xl font-bold uppercase">{t("aboutPage.experience")}</h2>
          <div className={`${panel} divide-y divide-slate-600`}>
            {jobs.map((job) => (
              <article key={job.key} className="flex flex-col gap-x-7 gap-y-1 py-6 sm:flex-row">
                <span className="w-28 flex-none font-bold text-amber-500">{job.period}</span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-xl font-bold">{t(`aboutPage.jobs.${job.key}.title`)}</h3>
                  <span className="text-indigo-300">{job.company}</span>
                  <ul className="mt-2 flex flex-col gap-2">
                    {t(`aboutPage.jobs.${job.key}.tasks`, { returnObjects: true }).map((task) => (
                      <li key={task} className="flex gap-3 before:mt-2 before:size-2 before:flex-none before:bg-amber-600">
                        {task}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="flex flex-col gap-10">
          <section className="flex flex-col gap-4">
            <h2 className="text-3xl font-bold uppercase">{t("aboutPage.education")}</h2>
            <div className={`${panel} divide-y divide-slate-600`}>
              {studies.map((study) => (
                <article key={study.key} className="flex flex-col gap-1 py-6">
                  <span className="font-bold text-amber-500">{study.period}</span>
                  <h3 className="text-xl font-bold">{t(`aboutPage.studies.${study.key}.title`)}</h3>
                  <span className="text-indigo-300">{t(`aboutPage.studies.${study.key}.school`)}</span>
                </article>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-3xl font-bold uppercase">{t("aboutPage.hobbiesTitle")}</h2>
            <ul className="flex flex-wrap gap-2">
              {t("aboutPage.hobbies", { returnObjects: true }).map((hobby) => (
                <li key={hobby} className="border-b-2 border-slate-500 bg-slate-900 px-3 py-1 text-indigo-200">
                  {hobby}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <section id="contact" className={`${panel} flex flex-col gap-6 py-8 lg:flex-row lg:items-center lg:justify-between`}>
        <div>
          <h2 className="text-3xl font-bold uppercase">{t("aboutPage.contact")}</h2>
          <p className="mt-2 text-lg">{t("aboutPage.contactText")}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-4 whitespace-nowrap">
          <a href={contactLinks.email} className="clip-cut flex items-center gap-2 bg-amber-600 px-6 py-3 font-bold tracking-wide text-slate-900 uppercase hover:bg-amber-500">
            <PlayIcon className="size-4" />
            {t("aboutPage.emailMe")}
          </a>
          <a href={contactLinks.github} className="border-b-4 border-amber-600 pt-2 pb-1">GitHub</a>
          <a href={contactLinks.linkedin} className="border-b-4 border-amber-600 pt-2 pb-1">LinkedIn</a>
        </div>
      </section>
    </div>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex justify-between gap-4 border-b border-slate-600 py-2.5 last:border-b-0">
      <dt className="flex-none font-bold text-indigo-300">{label}</dt>
      <dd className="text-right">{children}</dd>
    </div>
  );
}
