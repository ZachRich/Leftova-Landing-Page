import { Search, DollarSign, Clock } from 'lucide-react';
import heroImage from '@/assets/hero-phone-mockup.jpg';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-background via-accent to-secondary-light bg-ingredients-pattern overflow-hidden">
      <div className="container mx-auto px-4 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="fade-in-up space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Turn Your Leftover Ingredients Into{' '}
                <span className="text-primary">Tonight's Dinner</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                Leftova instantly finds recipes using what's already in your fridge - no more 5pm panic, 
                no more wasted food, no more ordering takeout.
              </p>
            </div>

            {/* Benefit Bullets */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg">
                  <Search className="w-6 h-6 text-primary-foreground" />
                </div>
                <span className="text-lg font-medium text-foreground">
                  Search recipes by the ingredients you have
                </span>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center shadow-lg">
                  <DollarSign className="w-6 h-6 text-secondary-foreground" />
                </div>
                <span className="text-lg font-medium text-foreground">
                  Save $1,300/year on wasted groceries
                </span>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-glow rounded-full flex items-center justify-center shadow-lg">
                  <Clock className="w-6 h-6 text-primary-foreground" />
                </div>
                <span className="text-lg font-medium text-foreground">
                  Get dinner ideas in under 30 seconds
                </span>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-4">
              <button className="btn-hero w-full sm:w-auto">
                Start Cooking with What You Have
              </button>
              <p className="text-sm text-muted-foreground">
                No signup required • 100% free to browse
              </p>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="fade-in-up lg:flex justify-center hidden">
            <div className="relative">
              <img 
                src={heroImage} 
                alt="Leftova app on phone showing recipe results"
                className="w-full max-w-lg h-auto object-cover rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500"
              />
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur-xl -z-10"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle background elements */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
    </section>
  );
};

export default HeroSection;