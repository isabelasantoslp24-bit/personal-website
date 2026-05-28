export default function PersonalWebsite() {
  return (
    <div className="min-h-screen bg-[#f7f3ee] text-[#1f1f1f] font-sans">
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="uppercase tracking-[0.3em] text-sm text-neutral-500 mb-4">
            Personal Website
          </p>

          <h1 className="text-5xl md:text-7xl font-light leading-tight mb-6">
            Isabela
            <span className="block font-medium">Santos</span>
          </h1>

          <p className="text-lg text-neutral-600 leading-relaxed max-w-xl mb-8">
            Profissional da área administrativa com interesse em RH,
            análise de dados e Power BI. Organizada, criativa e focada
            em crescimento profissional contínuo.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="px-6 py-3 rounded-2xl bg-black text-white hover:opacity-90 transition">
              LinkedIn
            </button>

            <button className="px-6 py-3 rounded-2xl border border-black hover:bg-black hover:text-white transition">
              Currículo
            </button>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-black/10 blur-3xl rounded-full" />

            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop"
              alt="Foto profissional"
              className="relative w-[320px] h-[420px] object-cover rounded-[2rem] shadow-2xl"
            />
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-neutral-100">
            <h3 className="text-xl font-medium mb-4">Experiência</h3>
            <p className="text-neutral-600 leading-relaxed">
              Experiência em rotinas administrativas, atendimento,
              organização de processos e suporte operacional.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-sm border border-neutral-100">
            <h3 className="text-xl font-medium mb-4">Cursos</h3>
            <p className="text-neutral-600 leading-relaxed">
              Desenvolvimento em Power BI, Excel e áreas relacionadas
              à gestão administrativa e RH.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-sm border border-neutral-100">
            <h3 className="text-xl font-medium mb-4">Objetivos</h3>
            <p className="text-neutral-600 leading-relaxed">
              Construir carreira nas áreas administrativas e analíticas,
              unindo organização, estratégia e tecnologia.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="bg-[#1f1f1f] text-white rounded-[2rem] p-10 md:p-14 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <p className="uppercase text-sm tracking-[0.3em] text-neutral-400 mb-3">
              Contato
            </p>

            <h2 className="text-3xl md:text-4xl font-light leading-tight">
              Vamos criar algo incrível.
            </h2>
          </div>

          <div className="space-y-2 text-neutral-300">
            <p>linkedin.com/in/isabela</p>
            <p>contato@email.com</p>
          </div>
        </div>
      </section>
    </div>
  )
}
