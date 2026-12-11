import { PlayIcon } from "@heroicons/react/20/solid";
import { useTranslation } from "react-i18next"

export default function Footer() {
  const {t} = useTranslation();
  return(
    <footer className="flex flex-col bg-slate-800/90 border-t-4 border-amber-600">
        <div className="flex flex-col justify-between items-center gap-6 mx-auto px-4 my-8 lg:flex-row lg:gap-120">
          <h1 className="text-3xl font-bold">{t("footer.invitation")}</h1>
          <div className="flex items-center gap-4 whitespace-nowrap lg:block lg:space-x-2">
            <a className="clip-cut bg-slate-500 text-slate-900 p-4" href="mailto:ahmed.alrubaye06@proton.me"><PlayIcon className="inline size-4" /> Email me</a>
            <a className="border-b-4 border-amber-600" href="https://github.com/Ahmed-Al-Rubaye">Github</a>
            <a className="border-b-4 border-amber-600" href="https://www.linkedin.com/in/ahmed-al-rubaye-b5a15a213/">LinkedIn</a>
          </div>
        </div>
        <div className="flex flex-row bg-slate-900 w-full py-1 justify-center items-center uppercase te">
          © 2026 Ahmed Al-Rubaye
        </div>
    </footer>
  )
}