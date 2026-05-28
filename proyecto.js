export default function PresentacionGerencial() {
  const methodologies = [
    {
      name: 'SCRUM',
      focus: 'Desarrollo iterativo basado en sprints',
      cost: 'Q344,138',
      sla: 'Respuesta crítica: 0-8 horas',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'KANBAN',
      focus: 'Flujo continuo y visualización de tareas',
      cost: 'Q539,400',
      sla: 'Monitoreo continuo y soporte operativo',
      color: 'from-purple-500 to-pink-500'
    },
    {
      name: 'SCRUMBAN',
      focus: 'Combinación entre Scrum y Kanban',
      cost: 'Q251,666.67',
      sla: 'Cobertura híbrida Build & Run',
      color: 'from-orange-500 to-red-500'
    },
    {
      name: 'XP',
      focus: 'Calidad técnica y pruebas automatizadas',
      cost: 'Q343,200',
      sla: 'Integración continua y testing constante',
      color: 'from-green-500 to-emerald-500'
    },
    {
      name: 'Water Scrum Fall',
      focus: 'Planeación tradicional + desarrollo ágil',
      cost: 'Q748,000',
      sla: 'Documentación y control formal',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      name: 'SAFe',
      focus: 'Escalamiento ágil empresarial',
      cost: 'Q1,115,400',
      sla: 'Coordinación multi-equipo y ART',
      color: 'from-indigo-500 to-violet-500'
    },
    {
      name: 'PMI',
      focus: 'Gestión formal de proyectos',
      cost: 'Q818,400',
      sla: 'Control de alcance, riesgos y comunicación',
      color: 'from-gray-700 to-gray-900'
    }
  ];

  const team = [
    'Project Manager',
    'Product Owner',
    'Scrum Master / Facilitador',
    'Release Train Engineer',
    'Frontend Senior Developer',
    'Backend Senior Developer',
    'Frontend Junior Developer',
    'Backend Junior Developer',
    'QA Tester',
    'DevOps Engineer',
    'Analista de Negocios',
    'Diseñador UX/UI'
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans">
      <section className="relative overflow-hidden px-8 py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10" />

        <div className="relative max-w-7xl mx-auto text-center">
          <div className="inline-block px-4 py-2 rounded-full bg-cyan-500/20 border border-cyan-400/30 mb-6">
            <p className="text-cyan-300 text-sm tracking-widest uppercase">
              Presentación Gerencial
            </p>
          </div>

          <h1 className="text-6xl font-black leading-tight mb-6">
            MQ Personalizarte
          </h1>

          <p className="text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
            Comparación y aplicación práctica de metodologías ágiles,
            metodologías escaladas y gestión tradicional de proyectos para
            el desarrollo de una plataforma de personalización de productos.
          </p>

          <div className="grid md:grid-cols-4 gap-6 mt-16">
            <div className="bg-slate-900/70 border border-slate-700 rounded-3xl p-6 shadow-2xl">
              <h3 className="text-4xl font-bold text-cyan-400">7</h3>
              <p className="text-slate-300 mt-2">Metodologías evaluadas</p>
            </div>

            <div className="bg-slate-900/70 border border-slate-700 rounded-3xl p-6 shadow-2xl">
              <h3 className="text-4xl font-bold text-green-400">58</h3>
              <p className="text-slate-300 mt-2">User Stories</p>
            </div>

            <div className="bg-slate-900/70 border border-slate-700 rounded-3xl p-6 shadow-2xl">
              <h3 className="text-4xl font-bold text-purple-400">9</h3>
              <p className="text-slate-300 mt-2">Sprints principales</p>
            </div>

            <div className="bg-slate-900/70 border border-slate-700 rounded-3xl p-6 shadow-2xl">
              <h3 className="text-4xl font-bold text-orange-400">Q1.1M</h3>
              <p className="text-slate-300 mt-2">Mayor inversión SAFe</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-8 py-20 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14 text-center">
            <h2 className="text-5xl font-bold mb-4">Equipo del Proyecto</h2>
            <p className="text-slate-400 text-lg">
              Roles estratégicos y técnicos involucrados en la implementación.
            </p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-slate-900 border border-slate-700 rounded-3xl p-6 hover:scale-105 transition-all duration-300 shadow-xl"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-2xl font-bold mb-5">
                  {index + 1}
                </div>

                <h3 className="text-xl font-semibold text-slate-100 leading-snug">
                  {member}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-8 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-5">
              Metodologías Implementadas
            </h2>

            <p className="text-slate-400 text-lg max-w-4xl mx-auto">
              Aplicación práctica de metodologías ágiles, híbridas,
              escaladas y tradicionales para el desarrollo de MQ Personalizarte.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {methodologies.map((methodology, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-3xl border border-slate-700 bg-slate-900 shadow-2xl"
              >
                <div
                  className={`h-3 bg-gradient-to-r ${methodology.color}`}
                />

                <div className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-3xl font-bold">
                      {methodology.name}
                    </h3>

                    <span className="px-4 py-2 rounded-full bg-slate-800 text-sm text-slate-300 border border-slate-600">
                      Metodología
                    </span>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <p className="text-sm uppercase tracking-widest text-slate-500 mb-2">
                        Enfoque principal
                      </p>

                      <p className="text-lg text-slate-200 leading-relaxed">
                        {methodology.focus}
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-slate-800 rounded-2xl p-5 border border-slate-700">
                        <p className="text-sm uppercase tracking-widest text-slate-500 mb-2">
                          Costo estimado
                        </p>

                        <h4 className="text-3xl font-bold text-green-400">
                          {methodology.cost}
                        </h4>
                      </div>

                      <div className="bg-slate-800 rounded-2xl p-5 border border-slate-700">
                        <p className="text-sm uppercase tracking-widest text-slate-500 mb-2">
                          SLA principal
                        </p>

                        <p className="text-slate-200 leading-relaxed text-sm">
                          {methodology.sla}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-8 py-24 bg-slate-900/60">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-5">
              SLA y Gestión de Servicios
            </h2>

            <p className="text-slate-400 text-lg max-w-3xl mx-auto">
              Compromisos operativos y tiempos de respuesta establecidos para MQ Personalizarte.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="bg-slate-900 border border-red-500/30 rounded-3xl p-8 shadow-2xl">
              <div className="w-16 h-16 rounded-2xl bg-red-500/20 flex items-center justify-center text-3xl mb-6">
                🔴
              </div>

              <h3 className="text-3xl font-bold mb-4 text-red-400">
                Prioridad Alta
              </h3>

              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                Tiempo de respuesta entre 0 y 8 horas hábiles.
              </p>

              <ul className="space-y-3 text-slate-400">
                <li>• Sistema caído</li>
                <li>• Fallas de autenticación</li>
                <li>• Problemas críticos de pago</li>
                <li>• Errores generales del sistema</li>
              </ul>
            </div>

            <div className="bg-slate-900 border border-yellow-500/30 rounded-3xl p-8 shadow-2xl">
              <div className="w-16 h-16 rounded-2xl bg-yellow-500/20 flex items-center justify-center text-3xl mb-6">
                🟡
              </div>

              <h3 className="text-3xl font-bold mb-4 text-yellow-400">
                Prioridad Media
              </h3>

              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                Tiempo de respuesta dentro de 48 horas.
              </p>

              <ul className="space-y-3 text-slate-400">
                <li>• Problemas parciales</li>
                <li>• Fallas en reportes</li>
                <li>• Errores visuales</li>
                <li>• Problemas de seguimiento</li>
              </ul>
            </div>

            <div className="bg-slate-900 border border-green-500/30 rounded-3xl p-8 shadow-2xl">
              <div className="w-16 h-16 rounded-2xl bg-green-500/20 flex items-center justify-center text-3xl mb-6">
                🟢
              </div>

              <h3 className="text-3xl font-bold mb-4 text-green-400">
                Prioridad Baja
              </h3>

              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                Tiempo de respuesta dentro de 5 días hábiles.
              </p>

              <ul className="space-y-3 text-slate-400">
                <li>• Ajustes visuales</li>
                <li>• Consultas funcionales</li>
                <li>• Mejoras menores</li>
                <li>• Solicitudes generales</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="px-8 py-24">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10 border border-cyan-500/20 rounded-[40px] p-12 shadow-2xl">
            <div className="text-center">
              <h2 className="text-5xl font-black mb-8">
                Conclusión Gerencial
              </h2>

              <p className="text-xl text-slate-300 leading-relaxed max-w-5xl mx-auto mb-10">
                Después del análisis comparativo entre metodologías ágiles,
                híbridas y tradicionales, se concluye que SCRUM representa la
                mejor opción para MQ Personalizarte debido a su flexibilidad,
                rapidez de entrega y adaptación constante a cambios.
              </p>

              <div className="grid md:grid-cols-3 gap-6 mt-12">
                <div className="bg-slate-900/70 border border-slate-700 rounded-3xl p-8">
                  <h3 className="text-2xl font-bold text-cyan-400 mb-4">
                    Mejor metodología
                  </h3>

                  <p className="text-4xl font-black">SCRUM</p>
                </div>

                <div className="bg-slate-900/70 border border-slate-700 rounded-3xl p-8">
                  <h3 className="text-2xl font-bold text-purple-400 mb-4">
                    Complemento técnico
                  </h3>

                  <p className="text-4xl font-black">XP</p>
                </div>

                <div className="bg-slate-900/70 border border-slate-700 rounded-3xl p-8">
                  <h3 className="text-2xl font-bold text-green-400 mb-4">
                    Control administrativo
                  </h3>

                  <p className="text-4xl font-black">PMI</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
