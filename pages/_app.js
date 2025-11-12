import '../styles/globals.css'
import Head from 'next/head'
import { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'


function MyApp({ Component, pageProps }) {
useEffect(() => { AOS.init({ duration: 700, once: true }) }, [])


return (
<>
<Head>
<title>Neerav Reddy | Portfolio</title>
<meta name="description" content="Neerav Reddy — Student, UI/UX & Developer. Projects, papers, and certificates." />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<link rel="icon" href="/favicon.ico" />
</Head>
<Component {...pageProps} />
</>
)
}


export default MyApp