import React, { useState, useEffect } from 'react';
import profile from "./assets/profile.png";
import explorentt from "./assets/explorentt.png";
import hair from "./assets/hair.png";

export default function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const projects = [
    {
      title: "ExploreNTT",
      category: "Mobile App",
      description: "Aplikasi Android untuk memperkenalkan destinasi wisata di Nusa Tenggara Timur dengan galeri, pencarian lokasi, dan pengenalan tempat berbasis gambar.",
      tech: ["Android", "Kotlin", "Figma", "REST API", "ML API"],
      image: explorentt,
      link: "https://www.canva.com/design/DAGIlthjAyw/ZioxzWFJMHub5-tfuQ-qlQ/edit?utm_content=DAGIlthjAyw&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton"
    },
    {
      title: "HairCare Men",
      category: "Mobile App",
      description: "Aplikasi edukasi perawatan rambut pria dengan artikel, video, katalog produk, serta fitur pencarian barbershop terdekat.",
      tech: ["Android", "Kotlin", "Figma", "Room", "Maps API"],
      image: hair,
      link: "https://www.figma.com/proto/RlquANQvr3KGe6bc4qiZnR"
    }
  ];

  const skills = [
    { name: "Mobile Development (Android)", level: "Advanced", category: "Mobile Dev" },
    { name: "Web Development", level: "Intermediate", category: "Web Dev" },
    { name: "Microsoft Word", level: "Advanced", category: "Office" },
    { name: "Microsoft Excel", level: "Intermediate", category: "Office" },
    { name: "Microsoft PowerPoint", level: "Advanced", category: "Office" },
    { name: "Python", level: "Intermediate", category: "Programming" },
    { name: "MySQL", level: "Intermediate", category: "Database" },
    { name: "Postman", level: "Intermediate", category: "Tools" },
  ];

  const contacts = [
    { name: 'Email', value: 'hafidzarrahman4@gmail.com', icon: '📧', link: 'mailto:hafidzarrahman4@gmail.com' },
    { name: 'GitHub', value: 'github.com/hafidzzznut', icon: '💻', link: 'https://github.com/hafidzzznut' },
    { name: 'LinkedIn', value: 'linkedin.com/in/mhafidzarrahman', icon: '💼', link: 'https://www.linkedin.com/in/mhafidzarrahman/' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white font-sans overflow-x-hidden">

      {/* Cursor Glow */}
      <div 
        className="fixed pointer-events-none z-50 w-96 h-96 rounded-full blur-3xl opacity-20 transition-all duration-700"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.5) 0%, transparent 70%)',
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
        }}
      />

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-40 backdrop-blur-xl bg-slate-950/50 border-b border-violet-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-black tracking-tighter bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
            HAFIDZ<span className="text-white">DEV</span>
          </h1>
          <div className="flex gap-8">
            {['About', 'Projects', 'Skills', 'Contact'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-violet-400 font-semibold">
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section id="about" className="min-h-screen flex items-center justify-center pt-20">
        <div className={`text-center transition-all duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
          

          <div className="flex justify-center">
            <img
              src={profile}
              alt="Profile"
              className="w-72 h-72 object-cover rounded-full border-4 border-violet-500 shadow-2xl"
            />
          </div>

          <h2 className="text-7xl font-black mt-6 mb-6">
            M Hafidz Arrahman
          </h2>
          <p className="text-xl text-slate-300 max-w-xl mx-auto mb-10">
            Software Developer dengan pengalaman mengembangkan aplikasi web dan mobile, 
            memiliki kemampuan dalam perancangan UI/UX, integrasi API, serta membangun sistem yang informatif, 
            mudah digunakan, dan berfokus pada pengalaman pengguna.
          </p>
          <a href="#projects" className="px-8 py-4 bg-violet-600 rounded-full font-bold hover:scale-105 transition">
            Lihat Projects →
          </a>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-32 px-6">
        <h3 className="text-5xl font-black text-center mb-20">Projects</h3>
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((p,i)=>(
            <div key={i} className="rounded-3xl overflow-hidden bg-slate-900 border border-violet-500/20 hover:scale-105 transition">
              <img src={p.image} className="w-full h-60 object-cover"/>
              <div className="p-6">
                <h4 className="text-2xl font-bold mb-2">{p.title}</h4>
                <p className="text-slate-400 mb-4">{p.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {p.tech.map((t,j)=>(
                    <span key={j} className="px-3 py-1 bg-violet-500/20 rounded-full text-xs">
                      {t}
                    </span>
                  ))}
                </div>
                <a href={p.link} target="_blank" className="text-violet-400 font-bold">
                  View Project →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-32 px-6 bg-violet-950/20">
        <h3 className="text-5xl font-black text-center mb-20">Skills</h3>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {skills.map((s,i)=>(
            <div key={i} className="p-6 bg-slate-900 rounded-xl border border-violet-500/20">
              <div className="flex justify-between">
                <span className="font-bold">{s.name}</span>
                <span className="text-violet-400">{s.level}</span>
              </div>
              <div className="text-xs text-slate-400">{s.category}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-32 px-6 text-center">
        <h3 className="text-5xl font-black mb-12">Contact</h3>
        <div className="flex flex-wrap justify-center gap-6">
          {contacts.map((c,i)=>(
            <a key={i} href={c.link} target="_blank"
              className="px-8 py-6 bg-slate-900 rounded-2xl border border-violet-500/20 hover:scale-105 transition min-w-[260px]">
              <div className="text-3xl">{c.icon}</div>
              <div className="text-slate-400">{c.name}</div>
              <div className="text-violet-400 font-bold">{c.value}</div>
            </a>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center border-t border-violet-500/20">
        <p className="text-slate-500">
          © 2025 Hafidz Arrahman — Software Developer
        </p>
      </footer>

    </div>
  );
}
