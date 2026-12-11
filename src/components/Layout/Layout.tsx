import { Outlet } from "react-router";
import Navbar from "../static/Navbar";
import Footer from "../static/Footer";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

export default function Layout(){
  const {i18n} = useTranslation();
  useEffect(() => {
  document.documentElement.lang = i18n.resolvedLanguage ?? "en";
}, [i18n.resolvedLanguage]);
  return(
    <div className="min-h-dvh bg-grid bg-slate-700 text-indigo-100">
      <div className="min-h-dvh w-[90%] lg:w-[80%] mx-auto flex flex-col">
        <Navbar />
        <main className="flex-1 py-7">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
   
  )
}