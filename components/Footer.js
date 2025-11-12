export default function Footer(){
return (
<footer className="mt-16 py-8 text-center text-slate-400">
<div className="container-custom">
<p>© {new Date().getFullYear()} Neerav Reddy. Built with Next.js + Tailwind.</p>
</div>
</footer>
)
}