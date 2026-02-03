'use client'

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden relative">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-black/70 backdrop-blur-xl z-50 shadow-2xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl md:text-3xl font-extrabold animate-rgb tracking-wide">
            Samar Abbas Shah
          </h1>
          <ul className="flex gap-8 text-sm md:text-base font-semibold">
            <li><a href="#home" className="hover:text-cyan-400 animate-rgb">Home</a></li>
            <li><a href="#about" className="hover:text-cyan-400 animate-rgb">About</a></li>
            <li><a href="#skills" className="hover:text-cyan-400 animate-rgb">Skills</a></li>
            <li><a href="#projects" className="hover:text-cyan-400 animate-rgb">Projects</a></li>
            <li><a href="#media" className="hover:text-cyan-400 animate-rgb">Media</a></li>
            <li><a href="#contact" className="hover:text-cyan-400 animate-rgb">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Animated Background Glow */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="floating-circle bg-fuchsia-500/30 w-[450px] h-[450px] rounded-full absolute top-10 left-10 blur-3xl"></div>
        <div className="floating-circle bg-cyan-400/30 w-[550px] h-[550px] rounded-full absolute top-1/3 right-0 blur-3xl"></div>
        <div className="floating-circle bg-purple-500/30 w-[400px] h-[400px] rounded-full absolute bottom-10 left-1/3 blur-3xl"></div>
      </div>

      {/* Home Section */}
      <section
        id="home"
        className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-32"
      >
        <h2 className="text-5xl md:text-7xl font-extrabold mb-6 animate-rgb leading-tight">
          Samar Abbas Shah
        </h2>
        <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl animate-rgb">
          AI Automation Expert • Full Stack Web Developer • Digital Innovator
        </p>

        <div className="flex flex-wrap gap-6 justify-center">
          <a href="#projects" className="boxed-btn bg-cyan-400 text-lg md:text-xl">
            View Projects
          </a>
          <a href="#contact" className="boxed-btn bg-pink-500 text-lg md:text-xl">
            Hire Me
          </a>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="min-h-screen flex flex-col justify-center items-center px-6 bg-gradient-to-b from-black to-gray-900 text-center"
      >
        <h3 className="section-title animate-rgb">About Me</h3>
        <p className="max-w-4xl text-gray-300 leading-relaxed text-lg md:text-xl animate-rgb">
          I am Samar Abbas Shah — an AI Automation Expert and Full Stack Web Developer.
          I build powerful, fast, and scalable digital products using Next.js, Tailwind CSS,
          and TypeScript. I specialize in automation systems, chatbots, API integrations,
          SaaS platforms, and intelligent workflows that save time and grow businesses.
        </p>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="min-h-screen flex flex-col justify-center items-center px-6 text-center"
      >
        <h3 className="section-title animate-rgb">My Skills</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl w-full">
          <div className="skill-box bg-gradient-to-r from-cyan-400 to-blue-500">Next.js</div>
          <div className="skill-box bg-gradient-to-r from-pink-500 to-purple-500">AI Automation</div>
          <div className="skill-box bg-gradient-to-r from-green-400 to-emerald-500">TypeScript</div>
          <div className="skill-box bg-gradient-to-r from-yellow-400 to-orange-500">Tailwind CSS</div>
          <div className="skill-box bg-gradient-to-r from-indigo-500 to-violet-500">API Integration</div>
          <div className="skill-box bg-gradient-to-r from-red-500 to-rose-500">Web Automation</div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="min-h-screen flex flex-col justify-center items-center px-6 bg-gradient-to-b from-black to-gray-900 text-center"
      >
        <h3 className="section-title animate-rgb">Featured Projects</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl w-full">
          <div className="project-card animate-rgb">AI Chatbot System</div>
          <div className="project-card animate-rgb">Automation Dashboard</div>
          <div className="project-card animate-rgb">SaaS Web Platform</div>
        </div>
      </section>

      {/* Media Section */}
      <section
        id="media"
        className="min-h-screen flex flex-col justify-center items-center px-6 text-center"
      >
        <h3 className="section-title animate-rgb">Media & YouTube</h3>
        <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="video-box">
            <iframe
              className="w-full h-72 md:h-80 rounded-3xl shadow-2xl"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="YouTube video"
              allowFullScreen
            ></iframe>
          </div>
          <div className="video-box">
            <iframe
              className="w-full h-72 md:h-80 rounded-3xl shadow-2xl"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="YouTube video"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="min-h-screen flex flex-col justify-center items-center px-6 bg-gradient-to-t from-black to-gray-900 text-center"
      >
        <h3 className="section-title animate-rgb">Contact Me</h3>
        <p className="text-gray-300 mb-8 text-lg md:text-xl animate-rgb">
          Let’s build something powerful and beautiful together.
        </p>

        <div className="flex flex-wrap gap-6 justify-center mb-8">
          <a
            href="https://wa.me/923008977030"
            target="_blank"
            className="boxed-btn bg-green-400 text-lg md:text-xl"
          >
            WhatsApp
          </a>
          <a
            href="mailto:samarfamily788@gmail.com"
            className="boxed-btn bg-cyan-400 text-lg md:text-xl"
          >
            Email
          </a>
        </div>

        {/* Social Links */}
        <div className="flex gap-8 text-lg md:text-xl">
          <a href="#" className="social-link">YouTube</a>
          <a href="#" className="social-link">LinkedIn</a>
          <a href="#" className="social-link">GitHub</a>
          <a href="#" className="social-link">Instagram</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-500 bg-black text-sm">
        © {new Date().getFullYear()} Samar Abbas Shah. All rights reserved.
      </footer>

      {/* Global Animations & Styles */}
      <style jsx global>{`
        @keyframes rgb {
          0% { color: rgb(255, 0, 0); }
          33% { color: rgb(0, 255, 0); }
          66% { color: rgb(0, 0, 255); }
          100% { color: rgb(255, 0, 0); }
        }
        .animate-rgb {
          animation: rgb 3s linear infinite;
        }

        .section-title {
          font-size: 3rem;
          font-weight: 900;
          margin-bottom: 2.5rem;
        }

        .boxed-btn {
          padding: 1rem 2rem;
          border-radius: 1.25rem;
          font-weight: 800;
          color: black;
          box-shadow: 0 15px 40px rgba(0,0,0,0.5);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .boxed-btn:hover {
          transform: translateY(-6px) scale(1.08);
          box-shadow: 0 25px 60px rgba(0,0,0,0.8);
        }

        .skill-box {
          padding: 2.2rem;
          border-radius: 2rem;
          font-weight: 900;
          font-size: 1.3rem;
          color: black;
          text-align: center;
          box-shadow: 0 20px 45px rgba(0,0,0,0.5);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .skill-box:hover {
          transform: translateY(-10px) scale(1.08);
          box-shadow: 0 35px 80px rgba(0,0,0,0.8);
        }

        .project-card {
          background: linear-gradient(135deg, #0f172a, #020617);
          padding: 2.2rem;
          border-radius: 2rem;
          font-weight: 800;
          font-size: 1.2rem;
          box-shadow: 0 25px 60px rgba(0,0,0,0.6);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .project-card:hover {
          transform: translateY(-12px) scale(1.06);
          box-shadow: 0 40px 90px rgba(0,0,0,0.9);
        }

        .video-box {
          background: linear-gradient(135deg, #1f2933, #020617);
          padding: 1.2rem;
          border-radius: 2rem;
          box-shadow: 0 25px 60px rgba(0,0,0,0.7);
        }

        .social-link {
          padding: 0.6rem 1.3rem;
          border-radius: 9999px;
          background: linear-gradient(90deg, #22d3ee, #a855f7, #f472b6);
          color: black;
          font-weight: 800;
          font-size: 1rem;
          box-shadow: 0 15px 40px rgba(0,0,0,0.5);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .social-link:hover {
          transform: translateY(-6px) scale(1.12);
          box-shadow: 0 30px 70px rgba(0,0,0,0.9);
        }

        .floating-circle {
          animation: float 12s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-25px); }
        }
      `}</style>
    </main>
  )
}
