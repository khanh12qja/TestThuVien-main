import { ShieldCheck, Zap, PieChart, Repeat } from 'lucide-react';

const features = [
  {
    title: "Real-time Tracking",
    description: "Every transaction is logged and categorized instantly using our proprietary AI engine.",
    icon: Zap,
  },
  {
    title: "Bank-Grade Security",
    description: "We use 256-bit AES encryption and multi-factor authentication to keep your data safe.",
    icon: ShieldCheck,
  },
  {
    title: "Advanced Analytics",
    description: "Deep dive into your spending habits with customizable reports and visual charts.",
    icon: PieChart,
  },
  {
    title: "Automated Rules",
    description: "Set up automated transfers, budgeting rules, and savings goals that work for you.",
    icon: Repeat,
  }
];

export default function Features() {
  return (
    <section id="features" className="py-32 bg-brand-muted">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Everything you need to master your money</h2>
          <p className="text-brand-secondary">Powerful tools that are easy to use. No manual spreadsheets, no complicated setups.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl border border-slate-100 hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="bg-brand-primary/5 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <feature.icon className="text-brand-primary w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-brand-secondary text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
