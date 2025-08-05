import { Smartphone, Search, ChefHat, Filter, Bookmark, ShoppingCart } from 'lucide-react';
import founderPhoto from '@/assets/founder-photo.jpg';

const ProductSection = () => {
  const steps = [
    {
      icon: Smartphone,
      title: "Open the app (no signup needed!)",
      description: "No email required, no lengthy onboarding. Just tap and start discovering."
    },
    {
      icon: Search,
      title: "Select ingredients from your fridge",
      description: "Tap the ingredients you have on hand. Our smart recognition knows hundreds of items."
    },
    {
      icon: ChefHat,
      title: "Pick from personalized recipes & start cooking",
      description: "Get recipes ranked by what you can make now, with substitution suggestions."
    }
  ];

  const features = [
    {
      icon: Filter,
      title: "Smart filters that actually work",
      description: "Dietary restrictions, cooking time, difficulty level - filters that understand real life."
    },
    {
      icon: Bookmark,
      title: "Save recipes for offline cooking",
      description: "Download recipes to cook without internet. Perfect for those kitchen dead zones."
    },
    {
      icon: ShoppingCart,
      title: "Auto-generated shopping lists",
      description: "Missing just one ingredient? We'll create a smart shopping list for your next trip."
    }
  ];

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Product Introduction */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Leftova: Your Leftover Ingredients, <span className="text-primary">Transformed</span>
          </h2>
        </div>

        {/* 3-Step Process */}
        <div className="mb-20">
          <h3 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-12">
            How It Works
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index} className="text-center fade-in-up">
                  <div className="relative mb-6">
                    <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto shadow-lg">
                      <IconComponent className="w-10 h-10 text-primary-foreground" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-secondary rounded-full flex items-center justify-center text-sm font-bold text-secondary-foreground">
                      {index + 1}
                    </div>
                  </div>
                  <h4 className="text-xl font-bold text-foreground mb-4">
                    {step.title}
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Founder Message */}
        <div className="mb-20">
          <div className="max-w-4xl mx-auto card-warm">
            <div className="grid md:grid-cols-4 gap-6 items-center">
              <div className="md:col-span-1">
                <img 
                  src={founderPhoto} 
                  alt="Founder of Leftova"
                  className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover mx-auto shadow-lg"
                />
              </div>
              <div className="md:col-span-3">
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  "Hi, I'm a tech founder who got tired of the nightly 'what's for dinner' stress.
                  I built Leftova to solve my own problem - and now it's helping thousands of families eat better, 
                  waste less, and actually enjoy cooking again."
                </p>
                <p className="text-sm font-medium text-primary">
                  — Founder of Leftova
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Highlights */}
        <div>
          <h3 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-12">
            Features You'll Love
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="card-warm text-center fade-in-up">
                  <div className="w-16 h-16 bg-secondary rounded-xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <IconComponent className="w-8 h-8 text-secondary-foreground" />
                  </div>
                  <h4 className="text-xl font-bold text-foreground mb-4">
                    {feature.title}
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Background elements */}
      <div className="absolute top-40 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-40 right-10 w-80 h-80 bg-secondary/5 rounded-full blur-3xl"></div>
    </section>
  );
};

export default ProductSection;