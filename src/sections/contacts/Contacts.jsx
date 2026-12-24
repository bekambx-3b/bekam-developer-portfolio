
import {
  Mail,
  Phone,
  MapPin,
  Send,
  BriefcaseBusiness,
  ExternalLink,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
  FaTelegram,
} from "react-icons/fa";

function Contacts({ isDark }) {
  const contactItems = [
    {
      title: "Phone",
      value: "+251 964 110 631",
      href: "tel:+251964110631",
      icon: Phone,
      color: "text-green-500",
    },
    {
      title: "Email",
      value: "bekambx@gmail.com",
      href: "mailto:bekambx@gmail.com",
      icon: Mail,
      color: "text-red-500",
    },
    {
      title: "GitHub",
      value: "github.com/bekambx-3b",
      href: "https://github.com/bekambx-3b",
      icon: FaGithub,
      color: "text-slate-700 dark:text-white",
    },
    {
      title: "LinkedIn",
      value: "Connect with me",
      href: "https://www.linkedin.com/in/bekam-3bx/",
      icon: FaLinkedin,
      color: "text-blue-600",
    },
    {
      title: "Telegram",
      value: "@BekamBa",
      href: "https://t.me/BekamBa",
      icon: FaTelegram,
      color: "text-sky-500",
    },
    {
      title: "Location",
      value: "Hosaena, Ethiopia",
      href: "https://www.google.com/maps/search/?api=1&query=Hosaena%2C+Ethiopia",
      icon: MapPin,
      color: "text-yellow-500",
    },
  ];

  return (
    <section
      id="contacts"
      className={`w-full scroll-mt-24 px-5 py-16 transition-colors duration-300 sm:px-8 md:py-20 ${
        isDark
          ? "bg-slate-900 text-white"
          : "bg-slate-50 text-slate-800"
      }`}
    >
      <div className="mx-auto max-w-6xl">

        {/* Section Introduction */}
        <div className="mb-14 text-center">
          <p className="mb-3 font-semibold uppercase tracking-widest text-yellow-600 dark:text-yellow-400">
            Get In Touch
          </p>

          <h2 className="mb-5 text-3xl font-bold sm:text-4xl md:text-5xl">
            Let's Build Something Great Together.
          </h2>

          <p
            className={`mx-auto max-w-2xl text-base leading-7 sm:text-lg ${
              isDark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            Have a project, an exciting opportunity, or an idea
            you'd like to bring to life? I'd love to hear from you.
            Let's connect and create something meaningful.
          </p>
        </div>

        {/* Contact Content */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">

          {/* Contact Information */}
          <div>
            <h3 className="mb-3 text-2xl font-bold">
              Get in Touch With Me
            </h3>

            <p
              className={`mb-8 leading-7 ${
                isDark ? "text-slate-400" : "text-slate-600"
              }`}
            >
              You can reach me through any of the platforms below.
              I'm always open to meaningful conversations,
              collaborations, and professional opportunities.
            </p>

            {/* Contact Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {contactItems.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.title}
                    href={item.href}
                    target={
                      item.title === "Phone" || item.title === "Email"
                        ? undefined
                        : "_blank"
                    }
                    rel={
                      item.title === "Phone" || item.title === "Email"
                        ? undefined
                        : "noopener noreferrer"
                    }
                    className={`group flex min-w-0 items-center gap-4 rounded-xl border p-4 transition-all duration-300 hover:-translate-y-1 hover:border-yellow-500 hover:shadow-lg ${
                      isDark
                        ? "border-slate-700 bg-slate-800 hover:bg-slate-700"
                        : "border-slate-200 bg-white hover:bg-yellow-50"
                    }`}
                  >
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                        isDark ? "bg-slate-900" : "bg-slate-100"
                      }`}
                    >
                      <Icon size={24} className={item.color} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h4 className="font-bold">
                        {item.title}
                      </h4>

                      <p
                        className={`truncate text-sm ${
                          isDark ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        {item.value}
                      </p>
                    </div>

                    <ExternalLink
                      size={16}
                      className="shrink-0 opacity-0 transition group-hover:opacity-100"
                    />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Contact Message Card */}
          <div
            className={`flex flex-col justify-center rounded-2xl border p-7 shadow-lg transition-colors duration-300 sm:p-10 ${
              isDark
                ? "border-slate-700 bg-slate-800"
                : "border-slate-200 bg-white"
            }`}
          >
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-yellow-400 text-slate-900">
              <BriefcaseBusiness size={28} />
            </div>

            <h3 className="mb-4 text-2xl font-bold">
              Have a Project in Mind?
            </h3>

            <p
              className={`mb-8 leading-8 ${
                isDark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              Whether you need a web application, a system,
              or a developer to help bring your idea to life,
              let's discuss your goals and explore how we
              can work together.
            </p>

            <a
              href="mailto:bekambx@gmail.com?subject=Project%20Inquiry"
              className="inline-flex w-fit items-center justify-center gap-3 rounded-xl border-2 border-yellow-600 bg-yellow-400 px-7 py-3 font-bold text-slate-900 shadow-md transition duration-300 hover:-translate-y-1 hover:bg-yellow-500"
            >
              <Mail size={20} />
              Let's Talk
            </a>

            <p
              className={`mt-6 text-sm ${
                isDark ? "text-slate-400" : "text-slate-500"
              }`}
            >
              I look forward to hearing from you!
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contacts;
