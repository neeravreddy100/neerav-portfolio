import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ProjectCard from '../components/ProjectCard'


const projects = [
{ title: 'College Buddy App', desc: 'Real-time chat + buddy matching. Built with MERN + Socket.io. Includes matching algorithm and admin panel.', tech: 'React • Node • MongoDB', live: '#', repo: '#' },
{ title: 'StudyPal (Pomodoro)', desc: 'Pomodoro timer + focus stats for students.', tech: 'React • IndexedDB', live: '#', repo: '#' },
]


export default function Projects(){
return (
<div>
<Navbar />
<main className="pt-28 container-custom py-12">
<h1 className="text-3xl font-semibold">Projects</h1>
<p className="mt-2 text-slate-400">Selected projects with short descriptions and links.</p>


<div className="mt-6 grid md:grid-cols-2 gap-6">
{projects.map(p => (
<div key={p.title} data-aos="fade-up"><ProjectCard {...p} /></div>
))}
</div>
</main>
<Footer />
</div>
)
}