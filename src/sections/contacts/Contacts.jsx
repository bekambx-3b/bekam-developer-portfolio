
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Code2,
  BriefcaseBusiness,
} from "lucide-react";

function Contacts() {
  return (
    <section
      id="contact"
      className=" px-6 py-20 font-serif "
    >
      <div className="mx-auto max-w-6xl">

        {/* Introduction */}
        <div className="mb-10 items-center text-center font-serif text-">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Let's Build Something Great Together.
          </h2>

          <p className="font-serif text-lg">
            Have a project, opportunity, or collaboration in mind?
          </p>

          <p className="font-serif text-lg ">
            I'd love to hear from you.
          </p>
        </div>

        {/* Contact information */}
        <div className="grid font-serif grid-cols-1 gap-10 md:grid-cols-2">

          <div>
            <h2 className="mb-6 text-2xl font-bold">
              Get in Touch With Me
            </h2>

            <p className="mb-8 leading-7 font-serif text-red-600">
              Feel free to connect with me through any of
              the platforms below. I'm always interested
              in meaningful conversations and opportunities.
            </p>

            <ul className="space-y-6">

              {/* Phone */}
              <li>
                <a
                  href="tel:+251964110631"
                  className="flex items-center gap-4 transition hover:text-blue-600"
                >
                  <Phone className="" size={22} />
                  <span>+251964110631</span>
                </a>
              </li>

              {/* Email */}
              <li>
                <a
                  href="mailto:bekambx@gmail.com"
                  className="flex items-center gap-4 transition hover:text-blue-600"
                >
                  <Mail size={22} />
                  <span>bekambx@gmail.com</span>
                </a>
              </li>

              {/* GitHub */}
              <li>
                <a
                  href="https://github.com/bekambx-3b"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 transition hover:text-blue-600"
                >
                  <Code2 size={22} />
                  <span>GitHub</span>
                </a>
              </li>

              {/* LinkedIn */}
              <li>
                <a
                  href="https://www.linkedin.com/in/bekam-3bx/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 transition hover:text-blue-600"
                >
                  <BriefcaseBusiness size={22} />
                  <span>LinkedIn</span>
                </a>
              </li>

              {/* Telegram */}
              <li>
                <a
                  href="https://t.me/BekamBa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 transition hover:text-blue-600"
                >
                  <Send size={22} />
                  <span>Telegram</span>
                </a>
              </li>

              {/* Location */}
              <li>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Hosaena%2C+Ethiopia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 transition hover:text-blue-600"
                >
                  <MapPin size={22} />
                  <span>Hosaena, Ethiopia</span>
                </a>
              </li>

            </ul>
          </div>

          {/* Contact information card */}
          <div className="rounded-2xl  p-8 shadow-md">
            <h3 className="mb-4 text-xl font-bold">
              Let's Connect!
            </h3>

            <p className=" leading-7 font-serif text-red-600">
              Whether you're looking for a developer,
              have an exciting project, or want to
              discuss technology, feel free to reach out.
            </p>

            <a
              href="mailto:bekambx@gmail.com"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-yellow-500 px-6 py-3 font-semibold text-white transition hover:bg-yellow-700"
            >
              <Mail size={18} />
              Email Me
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contacts;
