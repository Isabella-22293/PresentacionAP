export default function PresentacionGerencial() {

  const methodologies = [
    {
      name: 'SCRUM',
      subtitle: 'Metodología Ágil Principal',
      description:
        'SCRUM permite desarrollar el proyecto mediante sprints iterativos, entregas rápidas y adaptación continua a cambios del cliente.',
      cost: 329175,
      duration: '4.5 meses',
      recommendation: true,
      benefits: [
        'Entrega incremental',
        'Alta adaptabilidad',
        'Retroalimentación constante',
        'Reducción de retrabajo',
        'Mayor satisfacción del cliente'
      ],
      color: 'from-blue-500 to-cyan-500',
      border: 'border-cyan-500/30'
    },

    {
      name: 'KANBAN',
      subtitle: 'Gestión Operativa Continua',
      description:
        'KANBAN optimiza el flujo de trabajo mediante visualización de tareas y monitoreo continuo.',
      cost: 539400,
      duration: '4 Meses',
      recommendation: false,
      benefits: [
        'Flujo continuo',
        'Monitoreo visual',
        'Menor tiempo de espera',
        'Alta estabilidad operativa'
      ],
      color: 'from-purple-500 to-pink-500',
      border: 'border-purple-500/30'
    },

    {
      name: 'SCRUMBAN',
      subtitle: 'Metodología Híbrida',
      description:
        'SCRUMBAN combina la flexibilidad de SCRUM con el flujo continuo de KANBAN.',
      cost: 251666.67,
      duration: '4 Meses',
      recommendation: false,
      benefits: [
        'Flexibilidad híbrida',
        'Balance operativo',
        'Mejor control visual',
        'Adaptabilidad continua'
      ],
      color: 'from-orange-500 to-red-500',
      border: 'border-orange-500/30'
    },

    {
      name: 'XP',
      subtitle: 'Calidad Técnica',
      description:
        'Extreme Programming fortalece la calidad técnica mediante pruebas automatizadas.',
      cost: 431024,
      duration: '4 Meses',
      recommendation: false,
      benefits: [
        'Código limpio',
        'Integración continua',
        'Testing automatizado',
        'Reducción de errores'
      ],
      color: 'from-green-500 to-emerald-500',
      border: 'border-green-500/30'
    },

    {
      name: 'PMI',
      subtitle: 'Gestión Administrativa',
      description:
        'PMI fortalece el control financiero, documental y estratégico del proyecto.',
      cost: 325400,
      duration: '4 meses',
      roi: '33.37',
      recommendation: false,
      benefits: [
        'Gestión de riesgos',
        'Control financiero',
        'Planificación formal',
        'Seguimiento administrativo'
      ],
      color: 'from-gray-700 to-gray-900',
      border: 'border-gray-500/30'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">

      {/* HERO */}
      <section className="relative px-8 py-32 overflow-hidden">

        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10" />

        <div className="relative max-w-7xl mx-auto text-center">

          <h1 className="text-7xl font-black mb-8">
            MQ Personalizarte
          </h1>

          <p className="max-w-5xl mx-auto text-2xl text-slate-300 leading-relaxed">
            MQ Personalizarte es una empresa familiar dedicada a la personalización de articulos como camisas, sudaderos, gorras, tazas, entre otras. 
            Actualmente el proceso para esto es contactar a la empresa, dar la idea del diseño, que un integrante de la empresa realice 2 o 3 diseños para mostrar al cliente y que el cliente escoja el que más se adecue a lo que el cliente quiere. 

          </p>

          <div className="mt-16 bg-slate-900/70 border border-slate-700 rounded-[40px] p-10">

            <h2 className="text-4xl font-black mb-6">
              Objetivo
            </h2>

            <p className="text-xl text-slate-300 leading-relaxed max-w-5xl mx-auto">
              Implementar una plataforma web escalable enfocada en la personalización de productos,
              automatización de pedidos y optimización de procesos operativos
              mediante metodologías ágiles y gestión estratégica de proyectos.
            </p>
          </div>
        </div>
      </section>

      {/* METHODOLOGIES */}
      <section className="px-8 py-24">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-20">

            <h2 className="text-6xl font-black mb-6">
              Evaluación de Metodologías
            </h2>

            <p className="text-xl text-slate-400 max-w-4xl mx-auto leading-relaxed">
              Comparación financiera, operativa y estratégica de metodologías
              aplicadas al desarrollo de MQ Personalizarte.
            </p>
          </div>

          <div className="space-y-16">

            {methodologies.map((methodology, index) => (

              <div
                key={index}
                className={`relative overflow-hidden rounded-[40px] border ${methodology.border} bg-slate-900 shadow-2xl`}
              >

                <div className={`h-2 bg-gradient-to-r ${methodology.color}`} />

                <div className="grid lg:grid-cols-2 gap-12 p-12">

                  {/* LEFT */}
                  <div>

                    <div className="flex items-center gap-4 mb-8">

                      <div className="px-5 py-2 rounded-full bg-slate-800 border border-slate-700">
                        <span className="text-sm uppercase tracking-[0.25em] text-slate-300">
                          {methodology.subtitle}
                        </span>
                      </div>

                      {methodology.recommendation && (
                        <div className="px-5 py-2 rounded-full bg-cyan-500/20 border border-cyan-400 text-cyan-300 font-semibold">
                          Recomendación Principal
                        </div>
                      )}
                    </div>

                    <h2 className="text-6xl font-black mb-8">
                      {methodology.name}
                    </h2>

                    <p className="text-xl text-slate-300 leading-relaxed mb-10">
                      {methodology.description}
                    </p>

                    <div className="space-y-6">

                      {/* COST */}
                      <div className="bg-slate-800/70 border border-slate-700 rounded-3xl p-8">

                        <p className="text-sm uppercase tracking-widest text-slate-500 mb-4">
                          Inversión
                        </p>

                        <h3 className="text-5xl font-black text-green-400">
                          Q{methodology.cost.toLocaleString()}
                        </h3>
                      </div>

                      {/* TIME */}
                      <div className="bg-slate-800/70 border border-slate-700 rounded-3xl p-8">

                        <p className="text-sm uppercase tracking-widest text-slate-500 mb-4">
                          Tiempo Estimado
                        </p>

                        <h3 className="text-4xl font-black text-cyan-400">
                          {methodology.duration}
                        </h3>
                      </div>

                      {/* ROI */}
                      {methodology.roi && (
                        <div className="bg-slate-800/70 border border-slate-700 rounded-3xl p-8">

                          <p className="text-sm uppercase tracking-widest text-slate-500 mb-4">
                            ROI Estimado
                          </p>

                          <h3 className="text-4xl font-black text-yellow-400">
                            {methodology.roi}
                          </h3>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* RIGHT */}
                  <div className="bg-slate-800/40 border border-slate-700 rounded-[32px] p-8">

                    <h3 className="text-3xl font-bold mb-8">
                      Beneficios Estratégicos
                    </h3>

                    <div className="space-y-5">

                      {methodology.benefits.map((benefit, benefitIndex) => (

                        <div
                          key={benefitIndex}
                          className="flex items-center gap-4 bg-slate-900/70 border border-slate-700 rounded-2xl p-5"
                        >

                          <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${methodology.color}`} />

                          <p className="text-lg text-slate-200">
                            {benefit}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CONCLUSION */}
      <section className="px-8 py-28">

        <div className="max-w-7xl mx-auto">

          <div className="relative overflow-hidden rounded-[40px] border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10 p-16 shadow-2xl">

            <div className="text-center">

              <h2 className="text-6xl font-black mb-12">
                Mejor metodología
              </h2>

              <div className="max-w-6xl mx-auto space-y-8 text-left">

                <p className="text-2xl text-slate-300 leading-relaxed">
                  Después del análisis financiero, técnico y operativo de las
                  metodologías evaluadas, se concluye que
                  <span className="text-cyan-400 font-bold">
                    {' '}SCRUM
                  </span>
                  {' '}representa la mejor alternativa para el desarrollo
                  de MQ Personalizarte.
                </p>

                <p className="text-xl text-slate-300 leading-relaxed">
                  Aunque SCRUMBAN representa la metodología con menor
                  inversión inicial, SCRUM proporciona mayor estructura,
                  mejor control del proyecto, mayor capacidad de adaptación
                  y menor riesgo operativo para una plataforma empresarial
                  en crecimiento.
                </p>

                <div className="grid lg:grid-cols-3 gap-8 mt-14">

                  <div className="bg-slate-900/70 border border-slate-700 rounded-3xl p-10">

                    <h3 className="text-2xl font-bold text-cyan-400 mb-6">
                      Mejor Balance Estratégico
                    </h3>

                    <p className="text-lg text-slate-300 leading-relaxed">
                      SCRUM combina flexibilidad, control y rapidez
                      de implementación, permitiendo una mejor
                      gestión integral del proyecto.
                    </p>
                  </div>

                  <div className="bg-slate-900/70 border border-slate-700 rounded-3xl p-10">

                    <h3 className="text-2xl font-bold text-green-400 mb-6">
                      Inversión Controlada
                    </h3>

                    <p className="text-lg text-slate-300 leading-relaxed">
                      Con una inversión aproximada de
                      <span className="font-bold text-green-400">
                        {' '}Q329,175
                      </span>,
                      SCRUM mantiene una relación equilibrada entre
                      costo, alcance y eficiencia operativa.
                    </p>
                  </div>

                  <div className="bg-slate-900/70 border border-slate-700 rounded-3xl p-10">

                    <h3 className="text-2xl font-bold text-purple-400 mb-6">
                      Mayor Adaptabilidad
                    </h3>

                    <p className="text-lg text-slate-300 leading-relaxed">
                      La metodología permite responder rápidamente
                      a cambios, nuevas necesidades y mejoras
                      continuas durante el desarrollo.
                    </p>
                  </div>
                </div>

                <div className="mt-16 bg-slate-900/70 border border-cyan-500/20 rounded-[32px] p-12">

                  <h3 className="text-4xl font-black text-center mb-10">
                    Recomendación Final
                  </h3>

                  <p className="text-2xl text-slate-300 leading-relaxed text-center max-w-5xl mx-auto">
                    Se recomienda implementar
                    <span className="text-cyan-400 font-bold">
                      {' '}SCRUM
                    </span>
                    {' '}como metodología principal del proyecto,
                    complementándola con prácticas de
                    <span className="text-green-400 font-bold">
                      {' '}XP
                    </span>
                    {' '}para fortalecer la calidad técnica y con
                    lineamientos de
                    <span className="text-yellow-400 font-bold">
                      {' '}PMI
                    </span>
                    {' '}para mejorar el control administrativo y financiero.
                    Esta combinación proporciona una solución equilibrada,
                    flexible y estratégica para MQ Personalizarte.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}