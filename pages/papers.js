import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const papers = [
  {
    title: 'Adaptive Learning with LLMs',
    desc: 'Personalizing study plans and feedback for college students. Explores how large language models can adapt learning content dynamically based on user performance and learning speed.',
    link: '#'
  },
  {
    title: 'GenAI Tutors: Comparative Study on Learning Outcomes',
    desc: 'A study comparing learning outcomes between traditional study methods and GenAI-assisted tutoring systems, focusing on conceptual understanding and retention.',
    link: '#'
  },
  {
    title: 'Analysis of Contemporary Desktop Operating Systems',
    desc: 'A detailed comparative analysis of modern desktop operating systems, focusing on kernel structure, security mechanisms, and performance benchmarks.',
    link: '#'
  },
  {
    title: 'Evolution of Mobile OS Architectures',
    desc: 'A comprehensive look at mobile operating systems, their architecture design, and their transition from monolithic to microkernel-based structures.',
    link: '#'
  }
]

export default function Papers() {
  return (
    <div>
      <Navbar />
      <main className="pt-28 container-custom py-12">
        <h1 className="text-3xl font-semibold">Research Papers</h1>
        <p className="mt-2 text-slate-400">
          A collection of research and academic works authored or co-authored by Neerav Reddy.
        </p>

        <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {papers.map((p) => (
            <div
              key={p.title}
              className="card flex flex-col justify-between"
              data-aos="fade-up"
            >
              <div>
                <h3 className="font-semibold text-lg mb-2">{p.title}</h3>
                <p className="text-slate-300 text-sm mb-3">{p.desc}</p>
              </div>
              {p.link && (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block mt-auto text-brand-500 hover:text-brand-700 text-sm font-medium"
                >
                  View Paper →
                </a>
              )}
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}