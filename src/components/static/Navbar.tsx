import { PlayIcon } from "@heroicons/react/20/solid";
import { NavLink } from "react-router";
import { useTranslation } from "react-i18next";

const links = [
  { to : '/', labelKey: 'nav.home'},
  { to : '/projects', labelKey: 'nav.projects'},
  { to : '/about', labelKey: 'nav.about'}
] as const;

export default function Navbar() {
  const {t, i18n} = useTranslation();
  return(
    <nav className="flex flex-wrap justify-between items-center gap-y-3 py-6 w-full">
      <div className="clip-cut bg-amber-600 px-3 py-1 text-xl font-bold text-slate-900">
        AA
      </div>
      <div className="flex gap-1 text-sm whitespace-nowrap sm:gap-2 sm:text-base">
        {links.map(({to, labelKey}) => (
          <NavLink 
            key={to}
            to={to}
            end={to === '/'}
            className="clip-cut px-2.5 py-2 sm:px-3 sm:py-1 flex items-center gap-1.5 bg-slate-600 text-indigo-100 font-bold tracking-wide uppercase aria-[current]:bg-amber-600 aria-[current]:text-slate-900">
            {({isActive}) => (
              <>
                {isActive && <PlayIcon className="hidden size-4 sm:block" />}
                {t(labelKey)}
              </>
            )}
          </NavLink>
        ))}
        <button onClick={() => i18n.changeLanguage(i18n.resolvedLanguage === "en" ? "nl" : "en")}
        className="clip-cut px-2.5 py-2 sm:px-3 sm:py-1 flex items-center gap-1.5 font-bold tracking-wide uppercase bg-amber-600 text-slate-900">
          {i18n.language}
        </button>
      </div>
    </nav>
  )
}