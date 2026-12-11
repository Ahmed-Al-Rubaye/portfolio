import { NavLink } from "react-router";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";

export default function Hero(){
    const {t, i18n} = useTranslation();
    useEffect(() => {
    document.documentElement.lang = i18n.resolvedLanguage ?? "en";
    }, [i18n.resolvedLanguage]);
    return(
      <>
        <div className="flex flex-col gap-8 lg:flex-row lg:gap-0">
          <div className="flex flex-col w-full">
          <h1 className="text-4xl sm:text-5xl font-bold uppercase w-full">
            Ahmed Al-Rubaye
            <span className="block text-amber-600 text-2xl sm:text-3xl">{t("home.role")}</span>
            </h1>

            <p className="block text-indigo-100 text-xl sm:text-2xl">{t("home.intro")}</p>

            <div className="mt-8 flex flex-wrap gap-4">
                <NavLink to="/projects" className="clip-cut bg-slate-500 px-7 py-3 text-lg font-bold tracking-wide text-slate-900 uppercase hover:bg-slate-400">
                {t("home.viewProjects")}
                </NavLink>
                <NavLink to="/about#contact" className="clip-cut bg-slate-500 px-7 py-3 text-lg font-bold tracking-wide text-slate-900 uppercase hover:bg-slate-400">
                {t("home.contactMe")}
                </NavLink>
            </div>

            <p className="mt-8 flex items-center gap-3 text-sm text-indigo-200">
                <span className="font-bold tracking-[0.18em] uppercase">{t("home.languagesLabel")}</span>
                <span>{t("home.languages")}</span>
            </p>
            </div>
            
            <div className="clip-cut flex flex-col bg-slate-800 border-t-amber-600 border-t-4 w-full px-5 py-6 sm:px-8 lg:w-[50%]">
                <div className="flex flex-row gap-5 sm:gap-20">
                    <h3 className="flex flex-col border-b-amber-600 border-b-4 bg-slate-900 uppercase p-4 font-bold text-2xl">AA</h3>
                    <div className="flex flex-col *:text-indigo-200 *:uppercase">
                    <span className="text-sm">Player card</span>
                    <span className="text-2xl">Ahmed Al-Rubaye</span>
                    </div>
                </div>
                <hr className="text-indigo-300 my-4" />
                <div className="flex flex-row justify-between items-center">
                    <span className="text-indigo-300 font-bold">{t("home.classLabel")}</span>
                    <span>{t("home.class")}</span>
                </div>
                <hr className="text-indigo-300 my-4" />
                <div className="flex flex-row justify-between items-center">
                    <span className="text-indigo-300 font-bold">Main</span>
                    <span>ASP.NET Core</span>
                </div>
                <hr className="text-indigo-300 my-4" />
                <div className="flex flex-row justify-between items-center">
                    <span className="text-indigo-300 font-bold">Side</span>
                    <span>Blazor/React</span>
                </div>
                <hr className="text-indigo-300 my-4" />
                <div className="flex flex-row justify-between items-center">
                    <span className="text-indigo-300 font-bold">Status</span>
                    <span className="flex items-center gap-2 before:h-2 before:w-2 before:bg-amber-600">{t("home.openToWork")}</span>
                </div>
            </div>
        </div>
      </>
    )
}