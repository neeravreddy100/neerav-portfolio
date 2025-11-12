import Navbar from '../components/Navbar'
import Footer from '../components/Footer'


const certs = [
{ title: 'React Basics', issuer: 'Coursera', year: 2024 },
{ title: 'UI/UX Essentials', issuer: 'Udemy', year: 2024 },
]


export default function Certificates(){
return (
<div>
<Navbar />
<main className="pt-28 container-custom py-12">
<h1 className="text-3xl font-semibold">Certificates</h1>
<div className="mt-6 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
{certs.map(c => (
<div key={c.title} className="card" data-aos="fade-up">
<h3 className="font-semibold">{c.title}</h3>
<p className="text-slate-400 mt-1">{c.issuer} — {c.year}</p>
</div>
))}
</div>
</main>
<Footer />
</div>
)
}