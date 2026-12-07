import { Camera, Cpu, Headphones, Lock } from 'lucide-react';

const SOLUTIONS = [
  {
    icon: Lock,
    title: 'Accesos & Domótica',
    description:
      'Cerraduras faciales 3D, huella y RFID junto con interruptores y tomacorrientes inteligentes compatibles con Tuya Smart.',
    tag: 'Control desde tu app',
  },
  {
    icon: Camera,
    title: 'Videovigilancia con IA',
    description:
      'Cámaras EZVIZ y Hikvision de interior, exterior, doble/triple lente y autónomas con panel solar y conectividad 4G.',
    tag: 'Detección humana y vehicular',
  },
  {
    icon: Cpu,
    title: 'Redes, Videoporteros & UPS',
    description:
      'Routers Wi-Fi 6 Mesh, switches Hi-PoE, grabadores NVR, videoporteros IP y respaldo eléctrico UPS de hasta 3000 VA.',
    tag: 'Infraestructura confiable',
  },
  {
    icon: Headphones,
    title: 'Wearables & Audio HAVIT',
    description:
      'Anillos inteligentes, smartwatches AMOLED, auriculares con cancelación activa de ruido, periféricos y carga rápida.',
    tag: 'Entrega inmediata en isla',
  },
];

export function SolutionsSection() {
  return (
    <section
      id="soluciones"
      className="border-t border-slate-200/80 py-20 dark:border-white/5"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
            Soluciones diseñadas para cada espacio
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Integramos productos de consumo inmediato con proyectos de seguridad y
            automatización residencial o corporativa.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SOLUTIONS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="glass-panel group rounded-2xl p-6 transition hover:border-cyan-500/40 dark:hover:border-cyan-400/35"
              >
                <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-purple-500/15 to-cyan-500/15 p-3 text-cyan-600 dark:from-purple-500/20 dark:to-cyan-500/20 dark:text-cyan-300">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
                <span className="mt-4 inline-block text-xs font-medium text-cyan-600 dark:text-cyan-300">
                  {item.tag}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
