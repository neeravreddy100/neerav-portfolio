import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Contact() {
  return (
    <div>
      <Navbar />

      <main className="pt-28 container-custom py-12">
        <h1 className="text-3xl font-semibold">Contact</h1>
        <p className="mt-2 text-slate-400">
          Want to collaborate or have questions? Reach out via email or send a message below.
        </p>

        <div className="mt-8 grid md:grid-cols-2 gap-8">
          {/* Contact Info Section */}
          <div className="card" data-aos="fade-up">
            <h3 className="font-semibold text-lg mb-3">Get in Touch</h3>
            <p className="text-slate-300">
              I’m always open to discussing new opportunities, collaborations, or ideas.  
              Feel free to drop me a message — I’ll get back to you as soon as possible!
            </p>

            <div className="mt-5 space-y-3 text-sm">
              <p>
                <span className="text-brand-500 font-medium">Email:</span>{' '}
                <a href="mailto:neeravreddy10@gmail.com" className="accent">
                  neeravreddy10@gmail.com
                </a>
              </p>
              <p>
                <span className="text-brand-500 font-medium">LinkedIn:</span>{' '}
                <a
                  href="https://www.linkedin.com/in/neerav-reddy-623114290/"
                  target="_blank"
                  rel="noreferrer"
                  className="accent"
                >
                  linkedin.com/in/neerav-reddy-623114290
                </a>
              </p>
              <p>
                <span className="text-brand-500 font-medium">Location:</span>{' '}
                Mumbai, India
              </p>
            </div>
          </div>

          {/* Contact Form Section */}
          <div className="card" data-aos="fade-up" data-aos-delay="100">
            <h3 className="font-semibold text-lg mb-3">Send a Message</h3>
            <form
              action="https://formspree.io/f/yourFormId"
              method="POST"
              className="mt-2 space-y-4"
            >
              <div>
                <label htmlFor="name" className="text-sm text-slate-400">
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Enter your name"
                  className="w-full p-3 rounded-md bg-[#081024] border border-slate-800 mt-1 focus:border-brand-500 outline-none"
                />
              </div>

              <div>
                <label htmlFor="email" className="text-sm text-slate-400">
                  Your Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="w-full p-3 rounded-md bg-[#081024] border border-slate-800 mt-1 focus:border-brand-500 outline-none"
                />
              </div>

              <div>
                <label htmlFor="message" className="text-sm text-slate-400">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  placeholder="Write your message..."
                  className="w-full p-3 rounded-md bg-[#081024] border border-slate-800 mt-1 focus:border-brand-500 outline-none h-32 resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="px-5 py-2 bg-brand-500 rounded-md text-sm font-medium hover:bg-brand-700 transition-all"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}