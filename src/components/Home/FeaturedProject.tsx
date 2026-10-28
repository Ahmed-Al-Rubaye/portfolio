interface FeaturedProjectProps {
  number: number;
  name: string;
  oneLiner: string;
  tools: readonly string[];
  repoUrl?: string;
  demoUrl?: string;
}

export default function FeaturedProject({
  number,
  name,
  oneLiner,
  tools,
  repoUrl,
  demoUrl,
}: FeaturedProjectProps){
  return(
    <article className="clip-cut flex flex-col gap-3 border-t-6 border-amber-600 bg-slate-800 p-6">
      <div className="flex items-center gap-3">
        <span className="text-4xl leading-none font-bold text-amber-600">
          {String(number).padStart(2, "0")}
        </span>
        <h3 className="text-xl font-bold uppercase">{name}</h3>
      </div>
      <div className="flex flex-row items-center">
        <p className="text-lg">{oneLiner}</p>
      </div>
      <ul className="flex flex-wrap gap-2">
        {tools.map((tool, index) => (
          <li key={index} className="bg-slate-500 text-indigo-100 px-3 py-1 tracking-wide whitespace-nowrap uppercase">{tool}</li>
        ))}
      </ul>
      <div className="flex flex-row gap-2 mt-auto">
        {repoUrl && <a className="border-b-amber-600 border-b-4" href={repoUrl}>Repository</a>}
        {demoUrl &&  <a className="border-b-amber-600 border-b-4" href={demoUrl}>Demo</a>}
      </div>
    </article>
  )
}