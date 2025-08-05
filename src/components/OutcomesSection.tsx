import { Heart, PiggyBank, Users } from 'lucide-react';
import familyCooking from '@/assets/family-cooking.jpg';

const OutcomesSection = () => {
  const outcomes = [
    {
      icon: Heart,
      title: "The Calm Cook",
      description: "You open Leftova, tap the 3 ingredients you have, and instantly see 15 delicious options. Dinner decision made in 30 seconds.",
      image: familyCooking
    },
    {
      icon: PiggyBank,
      title: "The Smart Saver",
      description: "Your grocery bill drops 20%. Food waste becomes rare. That satisfaction of using every ingredient before it spoils.",
      image: familyCooking
    },
    {
      icon: Users,
      title: "The Family Hero",
      description: "Kids trying new foods. Partner impressed by variety. You're no longer the stressed parent - you're the creative chef who always has a plan.",
      image: familyCooking
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-background to-accent relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Imagine: Confident, Creative Dinners Every Night
          </h2>
        </div>

        <div className="space-y-16 mb-16">
          {outcomes.map((outcome, index) => {
            const IconComponent = outcome.icon;
            const isEven = index % 2 === 0;
            
            return (
              <div key={index} className={`fade-in-up grid lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:grid-flow-col-dense' : ''}`}>
                {/* Content */}
                <div className={`space-y-6 ${!isEven ? 'lg:col-start-2' : ''}`}>
                  <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center shadow-lg">
                    <IconComponent className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                    {outcome.title}
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {outcome.description}
                  </p>
                </div>

                {/* Image */}
                <div className={`${!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                  <div className="relative">
                    <img 
                      src={outcome.image} 
                      alt={outcome.title}
                      className="w-full h-80 object-cover rounded-2xl shadow-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Paradigm Shift Statement */}
        <div className="text-center">
          <div className="max-w-4xl mx-auto card-warm">
            <p className="text-xl md:text-2xl text-foreground leading-relaxed font-medium">
              The secret?{' '}
              <span className="text-red-500 line-through">Stop planning meals around recipes you might make.</span>
              {' '}
              <span className="text-primary font-bold">Start cooking with what you actually have.</span>
            </p>
          </div>
        </div>
      </div>

      {/* Background elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-secondary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
    </section>
  );
};

export default OutcomesSection;