import { Outlet } from "react-router";
import Navbar from "../static/Navbar";
import Footer from "../static/Footer";

export default function Layout(){
  return(
    <div className="min-h-dvh bg-grid bg-slate-700 text-indigo-100">
      <div className="min-h-dvh w-[80%] mx-auto flex flex-col">
        <Navbar />
        <main className="flex-1 py-7">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
   
  )
}