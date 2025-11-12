import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ProjectCard from '../components/ProjectCard'


export default function Home(){
const featured = [
{ title: 'College Buddy App', desc: 'Real-time chat and buddy matching system built with MERN + Socket.io.', tech: 'React • Node • MongoDB', live: '#', repo: '#' },
{ title: 'NeuraTask', desc: 'Smart assignment manager with reminders and Firebase syncing.', tech: 'Android • Firebase', live: '#', repo: '#' },
]


return (
<div>
<Navbar />


<main className="min-h-screen pt-28">
<section className="container-custom py-12">
<div className="grid md:grid-cols-2 gap-8 items-center">
<div data-aos="fade-up">
<h1 className="text-4xl md:text-5xl font-extrabold">Hi, I’m <span className="text-brand-500">Neerav Reddy</span>.</h1>
<p className="mt-4 text-slate-300">Student & developer — UI/UX-focused, tennis enthusiast, and creator. I build clean, usable interfaces and learning tools for students.</p>


<div className="mt-6 flex gap-4">
<a href="/projects" className="px-4 py-2 bg-brand-500 rounded-md">View Projects</a>
<a href="/contact" className="px-4 py-2 border border-slate-700 rounded-md">Contact Me</a>
</div>
</div>


<div data-aos="fade-left">
<div className="card flex items-center justify-center h-56">
<div className="text-center">
<div className="w-36 h-36 rounded-full bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center">
<span className="text-3xl">NR</span>
</div>
<p className="mt-4 text-slate-400 text-sm">UI/UX • Frontend • Projects</p>
</div>
</div>
</div>
</div>
</section>


<section className="container-custom py-8">
<h2 className="text-2xl font-semibold" data-aos="fade-up">Featured Projects</h2>
<div className="mt-6 grid md:grid-cols-2 gap-6">
{featured.map(p => (
<div key={p.title} data-aos="fade-up"><ProjectCard {...p} /></div>
))}
</div>
</section>
</main>


<Footer />
</div>
)
}