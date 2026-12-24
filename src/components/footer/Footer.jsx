
import { Mail, ArrowUp } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

function Footer() {
  return (
    <footer
      id="footer"
      className="mt-20 border-t-2 border-yellow-400 bg-slate-800 px-5 py-12 text-white font-serif sm:px-8 lg:px-16"
    >

      <div className="mx-auto max-w-7xl">

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">

          {/* Brand Section */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Bekam <span className="text-yellow-400">Bayizar.</span>
            </h2>

            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-300">
              A MERN Stack Developer passionate about
              building modern digital solutions,
              solving problems, and turning ideas into reality.
            </p>

            <p className="mt-4 font-bold text-yellow-400 text-lg">
              3Bx Company
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-bold text-yellow-400">
              Quick Links
            </h3>

            <ul className="flex flex-col gap-3 text-sm text-slate-300">

              {[
                ['Home', '#home'],
                ['About', '#about'],
                ['Skills', '#skills'],
                ['Projects', '#projects'],
                ['Contact', '#contacts'],
              ].map(([label, link]) => (
                <li key={label}>
                  <a
                    href={link}
                    className="inline-block transition-all duration-300 hover:translate-x-2 hover:text-yellow-400"
                  >
                    {label}
                  </a>
                </li>
              ))}

            </ul>
          </div>

          {/* Contact and Socials */}
          <div>
            <h3 className="mb-5 text-lg font-bold text-yellow-400">
              Let's Connect
            </h3>

            <a
              href="mailto:your-email@example.com"
              className="inline-flex items-center gap-3 text-sm text-slate-300 transition hover:text-yellow-400"
            >
              <Mail size={19} className="text-yellow-400" />
              Email Me
            </a>

            <div className="mt-7 flex items-center gap-4">

              {/* GitHub */}
              <a
                href="https://github.com/bekambx-3b"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="rounded-xl border border-slate-600 bg-slate-700 p-3 text-white transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:bg-yellow-400 hover:text-slate-900"
              >
                <FaGithub size={21} />
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com/in/bekam-3bx"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="rounded-xl border border-slate-600 bg-slate-700 p-3 text-white transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:bg-yellow-400 hover:text-slate-900"
              >
                <FaLinkedin size={21} />
              </a>

            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-slate-600 pt-7 text-center sm:flex-row">

          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} Bekam Bayizar.
            All rights reserved.
          </p>

          <p className="text-sm font-medium text-slate-300">
            Built with passion by
            <span className="font-bold text-yellow-400"> Bekam </span>
            | 3Bx Company
          </p>

          {/* Back to Top */}
          <a
            href="#home"
            aria-label="Back to top"
            className="rounded-xl border border-yellow-400 bg-yellow-400 p-3 text-slate-900 transition-all duration-300 hover:-translate-y-1 hover:bg-transparent hover:text-yellow-400"
          >
            <ArrowUp size={21} />
          </a>

        </div>

      </div>

    </footer>
  )
}

export default Footer
