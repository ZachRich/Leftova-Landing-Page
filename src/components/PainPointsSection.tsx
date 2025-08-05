import { Clock, Trash2, Smartphone } from 'lucide-react';

const PainPointsSection = () => {
  const painPoints = [
    {
      icon: Clock,
      title: "The 5 O'Clock Panic",
      description: "It's 5pm. Kids are hungry. You open the fridge and stare at random ingredients with no idea what to make. Another night of expensive takeout it is..."
    },
    {
      icon: Trash2,
      title: "The Guilt of Waste",
      description: "That wilted spinach. The chicken that expired yesterday. Americans waste $1,300 worth of food annually because we buy ingredients for recipes we never make."
    },
    {
      icon: Smartphone,
      title: "The App Frustration",
      description: "You download another recipe app. It demands your email before showing any recipes. The 'vegetarian' filter shows beef dishes. The ingredient search doesn't recognize 'roma tomatoes.' Delete."
    }
  ];

  return (
    <section className="py-20 bg-slate-900 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Sound Familiar? The Daily Dinner Struggle Is Real
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {painPoints.map((point, index) => {
            const IconComponent = point.icon;
            return (
              <div key={index} className="card-pain group">
                <div className="w-16 h-16 bg-red-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-red-500/30 transition-colors duration-300">
                  <IconComponent className="w-8 h-8 text-red-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">
                  {point.title}
                </h3>
                <p className="text-slate-300 leading-relaxed">
                  {point.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Transition Statement */}
        <div className="text-center">
          <div className="max-w-4xl mx-auto">
            <p className="text-xl md:text-2xl text-slate-300 leading-relaxed font-medium">
              You've tried meal planning apps, recipe websites, even those meal kit deliveries. 
              Nothing solves the core problem:{' '}
              <span className="text-orange-400 font-bold">using what you already have.</span>
            </p>
          </div>
        </div>
      </div>

      {/* Background elements */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-red-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl"></div>
    </section>
  );
};

export default PainPointsSection;