import { ArrowRight, Play } from 'lucide-react';
import { Button } from './ui/button.jsx';
import { ImageCarousel } from './ImageCarousel';

export function Hero() {
  return (
    <section id="home" className="pt-16 min-h-screen flex items-center bg-gradient-to-br from-background to-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm">
                ✨ Award-Winning Interior Design
              </div>
              
              <h1 className="text-4xl lg:text-6xl leading-tight">
                Transform Your Space Into Something 
                <span className="text-primary"> Extraordinary</span>
              </h1>
              
              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                We believe great design goes beyond aesthetics—it shapes the way you live, work, and feel. Our team of passionate designers specializes in creating timeless interiors that blend functionality, comfort, and style.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="px-8 py-6 text-lg group">
                Start Your Project
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button variant="outline" size="lg" className="px-8 py-6 text-lg group">
                <Play className="mr-2 w-5 h-5" />
                Watch Our Work
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border">
              <div className="text-center sm:text-left">
                <div className="text-3xl text-primary mb-1">500+</div>
                <div className="text-sm text-muted-foreground">Projects Completed</div>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-3xl text-primary mb-1">10+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-3xl text-primary mb-1">98%</div>
                <div className="text-sm text-muted-foreground">Client Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Right Content - Carousel */}
          <div className="relative">
            <ImageCarousel />
            
            {/* Floating Card */}
            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-lg shadow-xl border border-border max-w-xs">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary text-lg">🏆</span>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Best Interior Design</div>
                  <div className="text-primary">Award Winner 2024</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}