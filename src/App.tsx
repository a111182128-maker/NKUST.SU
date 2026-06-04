import { motion } from "motion/react";
import { portfolioData } from "./data";
import { 
  ArrowRight, Sparkles, FolderOpen, User, 
  ExternalLink, GraduationCap, Briefcase, Award 
} from "lucide-react";

export function SectionHeading({ title, subtitle, icon: Icon }: any) {
  return (
    <div className="mb-16">
      <div className="flex items-center gap-2 text-indigo-600 font-bold mb-3 tracking-wider text-sm">
        <Icon className="w-5 h-5" />
        <span className="uppercase">{subtitle}</span>
      </div>
      <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
        {title}
      </h2>
      <div className="h-1 w-20 bg-gradient-to-r from-indigo-600 to-cyan-500 mt-6 rounded-full" />
    </div>
  );
}

function App() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-50 selection:bg-indigo-100 selection:text-indigo-900">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <span className="font-extrabold text-xl tracking-tight text-slate-900">
            {portfolioData.name}
          </span>
          <div className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-600">
            <a href="#about" className="hover:text-indigo-600 transition-colors">關於我</a>
            <a href="#projects" className="hover:text-indigo-600 transition-colors">課程作業</a>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative pt-32 pb-40 px-6 overflow-hidden flex items-center justify-center min-h-[90vh]">
          <div className="absolute inset-0 bg-slate-50">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-50/50 rounded-full blur-3xl" />
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-50/50 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3" />
          </div>

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              {portfolioData.avatar && (
                <img 
                  src={portfolioData.avatar} 
                  alt={portfolioData.name} 
                  className="w-32 h-32 md:w-36 md:h-36 rounded-[2.5rem] object-cover border-4 border-white shadow-xl mb-8 shadow-indigo-500/20"
                  referrerPolicy="no-referrer"
                />
              )}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-slate-200 shadow-sm mb-8 text-sm font-bold text-slate-600 backdrop-blur-md">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>歡迎來到我的個人網站</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 tracking-tight mb-8 leading-[1.2]">
                {portfolioData.greeting}
              </h1>
              
              <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
                {portfolioData.role}
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
                <a
                  href="#projects"
                  className="px-8 py-4 bg-slate-900 text-white font-bold rounded-full hover:bg-slate-800 shadow-xl shadow-slate-900/20 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-900/20 w-full sm:w-auto flex items-center justify-center gap-2"
                >
                  開始探索 <ArrowRight className="w-5 h-5 flex-shrink-0" />
                </a>
                <a
                  href="#about"
                  className="px-8 py-4 bg-white text-slate-700 font-bold rounded-full hover:bg-slate-50 border border-slate-200 shadow-md shadow-slate-200/50 transition-all hover:-translate-y-1 w-full sm:w-auto"
                >
                  了解更多
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-6 py-24 pb-40 space-y-40">
          
          {/* About Section */}
          <motion.section 
            id="about" 
            className="scroll-mt-40"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <SectionHeading title="個人自傳" subtitle="ABOUT ME" icon={User} />
            <div className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/40 border border-slate-100 p-8 md:p-12">
              <div className="prose prose-lg text-slate-600 font-medium leading-relaxed max-w-none mb-12 whitespace-pre-line">
                {portfolioData.about}
              </div>
              
              <div className="grid md:grid-cols-2 gap-8 pt-8 border-t border-slate-100">
                <div>
                  <h3 className="flex items-center gap-2 font-bold text-slate-900 mb-6 font-xl">
                    <GraduationCap className="w-5 h-5 text-indigo-500" />
                    學歷
                  </h3>
                  <div className="space-y-6">
                    {portfolioData.education.map(edu => (
                      <div key={edu.id} className="relative pl-6 before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-indigo-500 before:rounded-full">
                        <div className="font-bold text-slate-900">{edu.school} {edu.department}</div>
                        <div className="text-slate-500 text-sm mt-1">{edu.degree} | {edu.period}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="flex items-center gap-2 font-bold text-slate-900 mb-6 font-xl">
                    <Briefcase className="w-5 h-5 text-indigo-500" />
                    工作經歷
                  </h3>
                  <div className="space-y-6">
                    {portfolioData.experience.map(exp => (
                      <div key={exp.id} className="relative pl-6 before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-indigo-500 before:rounded-full">
                        <div className="font-bold text-slate-900">{exp.company} - {exp.role}</div>
                        <div className="text-slate-500 text-sm mt-1 mb-2">{exp.period}</div>
                        <div className="text-slate-600 text-sm">{exp.description}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Skills Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <SectionHeading title="專業技能" subtitle="SKILLS & LANGUAGES" icon={Award} />
            <div className="grid md:grid-cols-2 gap-6">
              {portfolioData.skills.map((skillGroup, idx) => (
                <div key={idx} className="bg-white rounded-3xl p-8 border border-slate-100 shadow-lg shadow-slate-200/30">
                  <h3 className="text-xl font-extrabold text-slate-900 mb-6">{skillGroup.category}</h3>
                  <div className="flex flex-wrap gap-3">
                    {skillGroup.items.map((item, i) => (
                      <span key={i} className="px-5 py-2.5 bg-slate-50 border border-slate-200 text-slate-700 font-bold text-sm rounded-full shadow-sm">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Projects Section */}
          <motion.section 
            id="projects" 
            className="scroll-mt-40"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <SectionHeading title="課程作業" subtitle="FEATURED PROJECTS" icon={FolderOpen} />
            <div className="flex flex-col gap-12">
              {portfolioData.projects.map((project, idx) => (
                <div key={project.id} className="bg-white rounded-[2rem] shadow-lg shadow-slate-200/40 border border-slate-100 hover:shadow-2xl hover:shadow-slate-300/50 transition-all group flex flex-col overflow-hidden">
                  <div className={`h-24 md:h-32 bg-gradient-to-br p-6 flex items-end ${
                    idx % 2 === 0 ? 'from-blue-500 to-violet-500' : 'from-emerald-400 to-cyan-500'
                  }`}>
                    <div className="bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-white font-bold text-sm border border-white/30">
                      {project.course}
                    </div>
                  </div>
                  
                  <div className="p-8 md:p-10 flex flex-col md:flex-row gap-8 relative">
                    <div className="flex-1 flex flex-col">
                      {project.link ? (
                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="group/link flex items-center gap-2 text-2xl md:text-3xl font-extrabold text-slate-900 mb-4 hover:text-indigo-600 transition-colors">
                          {project.title}
                          <ExternalLink className="w-6 h-6 text-slate-400 group-hover/link:text-indigo-500 transition-colors" />
                        </a>
                      ) : (
                        <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-4 group-hover:text-indigo-600 transition-colors">
                          {project.title}
                        </h3>
                      )}
                      <p className="text-slate-600 leading-relaxed mb-8 text-[17px] font-medium">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mt-auto">
                        {project.tags.map((tag, i) => (
                          <span key={i} className="px-4 py-1.5 bg-slate-100 text-slate-600 font-bold text-xs rounded-full">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    {/* Associated Files / Embeds */}
                    {project.embedUrls && project.embedUrls.length > 0 && (
                      <div className="flex-1 flex flex-col md:max-w-[480px] w-full gap-4 shrink-0 bg-slate-50 border border-slate-100 p-4 rounded-2xl">
                        <h4 className="text-sm font-bold text-slate-500 mb-1 flex items-center gap-2 mb-2">
                          <FolderOpen className="w-4 h-4" />
                          內嵌檔案預覽
                        </h4>
                        {project.embedUrls.map((url, iframeIdx) => (
                          <div key={iframeIdx} className="relative w-full aspect-[4/3] rounded-lg overflow-hidden shadow-sm border border-slate-200">
                             <iframe 
                               src={url} 
                               className="absolute inset-0 w-full h-full" 
                               allow="autoplay; fullscreen"
                               referrerPolicy="no-referrer"
                             />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

        </div>
      </main>
      
      <footer className="bg-white border-t border-slate-200 py-12 text-center text-slate-500 font-medium">
        <p>© 2026 {portfolioData.name}. All rights reserved.</p>
        <p className="text-sm mt-2">{portfolioData.email} | {portfolioData.phone}</p>
      </footer>
    </div>
  );
}

export default App;
