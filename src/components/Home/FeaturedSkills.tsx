export default function FeaturedSkills() {
  return(
    <article>
      <h2 className="text-3xl font-bold ">LOADOUT</h2>
      <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="flex flex-col bg-slate-800 text-indigo-200 p-6">
          <h3 className="uppercase font-bold text-2xl mb-4">Backend</h3>
          <ul className="flex flex-wrap gap-2">
            <li className="bg-slate-900 text-indigo-200 border-b-2 border-slate-500 uppercase px-3 py-1">.NET 10</li>
            <li className="bg-slate-900 text-indigo-200 border-b-2 border-slate-500 uppercase px-3 py-1">C#</li>
            <li className="bg-slate-900 text-indigo-200 border-b-2 border-slate-500 uppercase px-3 py-1">PostgreSQL</li>
            <li className="bg-slate-900 text-indigo-200 border-b-2 border-slate-500 uppercase px-3 py-1">SQLite</li>
            <li className="bg-slate-900 text-indigo-200 border-b-2 border-slate-500 uppercase px-3 py-1">EF Core</li>
            <li className="bg-slate-900 text-indigo-200 border-b-2 border-slate-500 uppercase px-3 py-1">Dapper</li>
          </ul>
        </div>
        <div className="flex flex-col bg-slate-800 text-indigo-200 p-6">
          <h3 className="uppercase font-bold text-2xl mb-4">Frontend</h3>
          <ul className="flex flex-wrap gap-2">
            <li className="bg-slate-900 text-indigo-200 border-b-2 border-slate-500 uppercase px-3 py-1">React</li>
            <li className="bg-slate-900 text-indigo-200 border-b-2 border-slate-500 uppercase px-3 py-1">Typescript</li>
            <li className="bg-slate-900 text-indigo-200 border-b-2 border-slate-500 uppercase px-3 py-1">TailwindCSS</li>
            <li className="bg-slate-900 text-indigo-200 border-b-2 border-slate-500 uppercase px-3 py-1">Blazor</li>
          </ul>
        </div>
        <div className="flex flex-col bg-slate-800 text-indigo-200 p-6">
          <h3 className="uppercase font-bold text-2xl mb-4">Others</h3>
          <ul className="flex flex-wrap gap-2">
            <li className="bg-slate-900 text-indigo-200 border-b-2 border-slate-500 uppercase px-3 py-1">Git</li>
            <li className="bg-slate-900 text-indigo-200 border-b-2 border-slate-500 uppercase px-3 py-1">Docker</li>
            <li className="bg-slate-900 text-indigo-200 border-b-2 border-slate-500 uppercase px-3 py-1">Caddy</li>
            <li className="bg-slate-900 text-indigo-200 border-b-2 border-slate-500 uppercase px-3 py-1">Proxmox</li>
          </ul>
        </div>
      </div>
    </article>
  )
}