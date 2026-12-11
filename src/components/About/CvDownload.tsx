import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ArrowDownTrayIcon, ChevronDownIcon } from "@heroicons/react/20/solid";
import { cvs } from "../../data/about";

export default function CvDownload() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="cv-options"
        className="clip-cut flex cursor-pointer items-center justify-center gap-2 bg-amber-600 px-5 py-3 font-bold tracking-wide text-slate-900 uppercase hover:bg-amber-500"
      >
        {t("aboutPage.downloadCv")}
        <ChevronDownIcon className={`size-5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <div id="cv-options" hidden={!open}>
        <div className="grid grid-cols-2 gap-2">
          {cvs.map((cv) => (
            <a
              key={cv.lang}
              href={cv.file}
              download
              hrefLang={cv.lang}
              className="flex items-center justify-center gap-2 border-b-2 border-slate-500 bg-slate-900 px-3 py-3 hover:border-amber-600"
            >
              <ArrowDownTrayIcon className="size-4" />
              <span lang={cv.lang}>{cv.label}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
