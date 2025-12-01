import React from "react";

// Modern single-file React portfolio component using TailwindCSS
// Default export: <VinothPortfolio />

export default function VinothPortfolio() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 antialiased">
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-sky-600">B. VINOTH KUMAR</h1>
            <p className="text-sm text-gray-600">Backend Developer • PHP • MySQL • JavaScript • jQuery</p>
          </div>
          <nav className="space-x-4">
            <a href="#projects" className="text-sm hover:text-sky-600">Projects</a>
            <a href="#experience" className="text-sm hover:text-sky-600">Experience</a>
            <a href="#contact" className="text-sm hover:text-sky-600">Contact</a>
            <a href="/Vinoth_Modern_Resume.pdf" download className="ml-4 inline-block bg-sky-600 text-white px-4 py-2 rounded-lg text-sm shadow">Download CV</a>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <section className="grid md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-2">
            <h2 className="text-4xl font-bold leading-tight">Hi, I’m Vinoth — Backend Developer</h2>
            <p className="mt-4 text-gray-700">I build reliable, performant backend systems using Core PHP, MySQL and REST APIs. I’m experienced in payment gateway integrations, WhatsApp & CRM integrations, cron automation and production support. I enjoy optimizing systems and automating manual workflows to improve reliability and developer velocity.</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href="mailto:johnvictor.vioth@gmail.com" className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded shadow-sm text-sm">✉ johnvictor.vioth@gmail.com</a>
              <a href="tel:+918148606244" className="inline-flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded shadow-sm text-sm">📞 +91 81486 06244</a>
              <a href="#contact" className="inline-flex items-center gap-2 bg-sky-50 text-sky-700 px-4 py-2 rounded shadow-sm text-sm">Let’s Talk</a>
            </div>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-white rounded-lg shadow-sm">
                <div className="text-sm text-gray-500">Experience</div>
                <div className="mt-1 font-semibold text-lg">8+ yrs</div>
              </div>
              <div className="p-4 bg-white rounded-lg shadow-sm">
                <div className="text-sm text-gray-500">Primary Stack</div>
                <div className="mt-1 font-semibold text-lg">PHP • MySQL</div>
              </div>
              <div className="p-4 bg-white rounded-lg shadow-sm">
                <div className="text-sm text-gray-500">Location</div>
                <div className="mt-1 font-semibold text-lg">Chennai, India</div>
              </div>
            </div>
          </div>

          <aside className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-semibold text-lg">Skills</h3>
            <ul className="mt-3 space-y-2 text-sm text-gray-700">
              <li>PHP (Core)</li>
              <li>MySQL — schema & query optimization</li>
              <li>JavaScript, jQuery & AJAX</li>
              <li>REST APIs & integrations</li>
              <li>Payment Gates: PayU, Razorpay</li>
              <li>WhatsApp API, Meritto CRM, Zoho Books</li>
              <li>AWS basics, Cron jobs, Git</li>
            </ul>
          </aside>
        </section>

        <section id="projects" className="mt-12">
          <h3 className="text-2xl font-bold">Selected Projects</h3>
          <p className="text-gray-600 mt-2">(Short descriptions focused on your contribution and impact.)</p>

          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <article className="bg-white p-6 rounded-lg shadow-sm">
              <h4 className="font-semibold">Payment & Order Microflow</h4>
              <p className="text-sm text-gray-700 mt-2">Integrated PayU & Razorpay with secure server-side verification, order reconciliation and webhook handling. Reduced failed payment support tickets by ~30% through retries and reconciliation scripts.</p>
              <div className="mt-3 text-xs text-gray-500">Tech: PHP, MySQL, Webhooks, Cron</div>
            </article>

            <article className="bg-white p-6 rounded-lg shadow-sm">
              <h4 className="font-semibold">WhatsApp Notifications Platform</h4>
              <p className="text-sm text-gray-700 mt-2">Built templated WhatsApp outbound flows using MSG91, with fallbacks and retry logic. Created admin UI for sending transactional templates and logging delivery statuses.</p>
              <div className="mt-3 text-xs text-gray-500">Tech: PHP, REST APIs, MSG91</div>
            </article>

            <article className="bg-white p-6 rounded-lg shadow-sm">
              <h4 className="font-semibold">CRM & Zoho Books Sync</h4>
              <p className="text-sm text-gray-700 mt-2">Implemented bidirectional sync between Meritto CRM and Zoho Books for invoices & customer data, ensuring data consistency and automating accounting workflows.</p>
              <div className="mt-3 text-xs text-gray-500">Tech: PHP, Zoho API, Cron</div>
            </article>

            <article className="bg-white p-6 rounded-lg shadow-sm">
              <h4 className="font-semibold">Performance Tuning</h4>
              <p className="text-sm text-gray-700 mt-2">Optimized heavy read queries with indexing and query refactors. Implemented caching for repeated lookup endpoints to reduce DB load.</p>
              <div className="mt-3 text-xs text-gray-500">Tech: MySQL, Query Optimization</div>
            </article>
          </div>
        </section>

        <section id="experience" className="mt-12">
          <h3 className="text-2xl font-bold">Experience</h3>
          <div className="mt-6 space-y-4">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-semibold">Macapp Studio Pvt Ltd</h4>
                  <div className="text-sm text-gray-600">Backend Developer & Support • Nov 2017 - Dec 2024</div>
                </div>
                <div className="text-sm text-gray-500">Chennai</div>
              </div>

              <ul className="mt-4 list-disc ml-5 text-gray-700">
                <li>Built and maintained core backend modules using PHP & MySQL.</li>
                <li>Designed and implemented RESTful endpoints consumed by web and mobile clients.</li>
                <li>Integrated payments and third-party services (WhatsApp, Zoho Books, Meritto CRM).</li>
                <li>Set up cron jobs for reporting, data-cleanup and sync tasks.</li>
                <li>Maintained production stability & performed root-cause analysis on incidents.</li>
              </ul>

              <div className="mt-4 text-sm text-gray-600">Key achievements: Performance improvements, automation of manual processes, and reduced incident MTTR.</div>
            </div>
          </div>
        </section>

        <section id="contact" className="mt-12">
          <h3 className="text-2xl font-bold">Contact</h3>
          <div className="mt-6 bg-white p-6 rounded-lg shadow-sm grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-gray-700">Want to hire me for backend development, API integrations, or performance tuning? Let’s talk.</p>

              <div className="mt-4 space-y-2 text-sm text-gray-700">
                <div>📍 Chennai, TN, India</div>
                <div>✉ <a className="text-sky-600" href="mailto:johnvictor.vioth@gmail.com">johnvictor.vioth@gmail.com</a></div>
                <div>📞 <a className="text-sky-600" href="tel:+918148606244">+91 81486 06244</a></div>
                <div className="mt-4 flex gap-3">
                  <a href="/Vinoth_Modern_Resume.pdf" download className="inline-block bg-sky-600 text-white px-4 py-2 rounded">Download PDF</a>
                  <a href="/Vinoth_Modern_Resume.docx" download className="inline-block bg-gray-100 border px-4 py-2 rounded text-gray-800">Download DOCX</a>
                </div>
              </div>
            </div>

            <form className="space-y-3" onSubmit={(e)=>{e.preventDefault(); window.location='mailto:johnvictor.vioth@gmail.com?subject=Portfolio%20Inquiry&body=Hi%20Vinoth,' }}>
              <input required className="w-full border rounded px-3 py-2" placeholder="Your name" />
              <input required className="w-full border rounded px-3 py-2" placeholder="Your email" />
              <textarea required className="w-full border rounded px-3 py-2" rows={4} placeholder="Message"></textarea>
              <button className="bg-sky-600 text-white px-4 py-2 rounded">Send Message</button>
            </form>
          </div>
        </section>

        <footer className="mt-12 text-center text-sm text-gray-500">© {new Date().getFullYear()} B. Vinoth Kumar — Backend Developer</footer>
      </main>
    </div>
  );
}
