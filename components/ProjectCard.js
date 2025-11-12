export default function ProjectCard({title, desc, tech, live, repo}){
return (
<div className="card hover:translate-y-1 transition-transform">
<h3 className="text-lg font-semibold">{title}</h3>
<p className="mt-2 text-slate-300">{desc}</p>
<p className="mt-3 text-sm text-slate-400">{tech}</p>
<div className="mt-4 flex gap-3">
{live && <a className="px-3 py-1 bg-brand-500 rounded-md text-sm" href={live} target="_blank" rel="noreferrer">Live</a>}
{repo && <a className="px-3 py-1 border border-slate-700 rounded-md text-sm" href={repo} target="_blank" rel="noreferrer">Repo</a>}
</div>
</div>
)
}