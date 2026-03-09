import React from 'react';
import { Video, Smartphone, Wrench, Users, Gift, Award } from 'lucide-react';

const Benefits: React.FC = () => {
  const benefits = [
    {
      icon: Video,
      title: "📺 Schritt-für-Schritt Video-Tutorials",
      description: "Lern, wie du Amigurumi-Babyschueh häklisch, au wenn du no gar kei Erfahrig häsch."
    },
    {
      icon: Smartphone,
      title: "📱 Sofortige Zuegang + Handy-App",
      description: "Lern, wo und wenn du wotsch."
    },
    {
      icon: Wrench,
      title: "🧶 Eifachs Material",
      description: "Du bruuchsch nume eifachi Sache — Garn, Nadle und Füllmaterial."
    },
    {
      icon: Users,
      title: "💡 Perfekt für Afänger",
      description: "Du muesch nöd chöne häkle. Ideal für jedes Alter, ganz eifach z'lerne."
    },
    {
      icon: Gift,
      title: "🎁 4 exklusivi Boni",
      description: "Lieferantelischte, Priisgstaltig, wie mer super Föteli macht und wie mer alles schick verpackt."
    },
    {
      icon: Award,
      title: "👶 Häkeltechnike",
      description: "Lern, wie du Amigurumi-Babyschueh mit fiine Details wie en Profi herstellsch."
    }
  ];

  return (
    <section className="py-12 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <h3 className="text-3xl md:text-4xl font-black text-center text-gray-800 mb-10 leading-tight">
          Zämefassig vo allem, wo du überchunnsch
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl hover:scale-105 transition-all duration-300 text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>

                <h4 className="text-xl font-bold text-gray-800 mb-4 text-center">
                  {benefit.title}
                </h4>

                <p className="text-gray-600 leading-relaxed text-center">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;