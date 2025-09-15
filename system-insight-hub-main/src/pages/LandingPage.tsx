import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Shield, 
  Zap, 
  Eye, 
  Lock, 
  Activity, 
  CheckCircle,
  Star,
  TrendingUp,
  Globe,
  Users,
  ChevronRight,
  Play,
  ArrowDown,
  Sparkles
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import heroImage from '@/assets/hero-cybersecurity.jpg';
import dashboardPreview from '@/assets/dashboard-preview.jpg';
import securityShield from '@/assets/security-shield.jpg';

const LandingPage = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const [currentStat, setCurrentStat] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    
    // Animated stats counter
    const interval = setInterval(() => {
      setCurrentStat(prev => (prev + 1) % 4);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const stats = [
    { value: '99.9%', label: 'Threat Detection Rate', icon: <Shield className="w-6 h-6" /> },
    { value: '50M+', label: 'Threats Blocked', icon: <Lock className="w-6 h-6" /> },
    { value: '24/7', label: 'Real-time Protection', icon: <Activity className="w-6 h-6" /> },
    { value: '1M+', label: 'Users Protected', icon: <Users className="w-6 h-6" /> }
  ];

  const features = [
    {
      icon: <Eye className="w-8 h-8 text-security-accent" />,
      title: 'AI-Powered Detection',
      description: 'Advanced machine learning algorithms detect even the most sophisticated spyware and malware threats.',
      highlight: 'Real-time Analysis'
    },
    {
      icon: <Zap className="w-8 h-8 text-live-pulse" />,
      title: 'Lightning Fast Scans',
      description: 'Complete system scans in seconds with our optimized scanning engine that never slows down your system.',
      highlight: 'Zero Impact'
    },
    {
      icon: <Shield className="w-8 h-8 text-live-warning" />,
      title: 'Advanced Quarantine',
      description: 'Safely isolate threats with our intelligent quarantine system that prevents any possibility of reinfection.',
      highlight: 'Bulletproof Security'
    },
    {
      icon: <Globe className="w-8 h-8 text-live-critical" />,
      title: 'Global Threat Intelligence',
      description: 'Stay protected with real-time updates from our global threat intelligence network monitoring worldwide.',
      highlight: 'Always Updated'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'IT Director',
      company: 'TechCorp Inc.',
      image: '👩‍💼',
      rating: 5,
      text: 'This is the most comprehensive security solution we have ever used. The AI detection is phenomenal.'
    },
    {
      name: 'Michael Chen',
      role: 'Cybersecurity Analyst',
      company: 'SecureNet Ltd.',
      image: '👨‍💻',
      rating: 5,
      text: 'Finally, a security tool that actually catches everything. The real-time protection is outstanding.'
    },
    {
      name: 'Emily Rodriguez',
      role: 'System Administrator',
      company: 'DataShield Corp.',
      image: '👩‍🔬',
      rating: 5,
      text: 'The user interface is intuitive and the threat analysis is incredibly detailed. Highly recommended!'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-security-background via-security-card to-security-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-glass-bg/80 border-b border-glass-border">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-security-accent/20 rounded-lg shadow-shadow-glow-primary animate-glow-pulse">
                <Shield className="h-8 w-8 text-security-accent" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-security-accent to-primary-glow bg-clip-text text-transparent">
                  System Spyware Detection
                </h1>
                <p className="text-xs text-security-muted">Advanced Threat Protection</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                className="text-security-foreground hover:text-security-accent hover:bg-glass-highlight"
              >
                Features
              </Button>
              <Button 
                variant="ghost"
                className="text-security-foreground hover:text-security-accent hover:bg-glass-highlight"
              >
                Pricing
              </Button>
              <Button
                onClick={() => navigate('/dashboard')}
                className="bg-security-accent hover:bg-security-accent/90 shadow-shadow-glow-primary"
              >
                Launch Dashboard
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-security-accent/10 via-transparent to-live-pulse/10" />
        <div 
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-security-background via-transparent to-transparent" />
        
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="space-y-4">
                <Badge className="bg-security-accent/20 text-security-accent border-security-accent/30 animate-glow-pulse">
                  <Sparkles className="w-4 h-4 mr-1" />
                  Next-Generation Security
                </Badge>
                
                <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-security-accent via-primary-glow to-live-pulse bg-clip-text text-transparent animate-gradient-shift">
                    Ultimate
                  </span>
                  <br />
                  <span className="text-security-foreground">Spyware</span>
                  <br />
                  <span className="text-security-foreground">Protection</span>
                </h1>
                
                <p className="text-xl text-security-muted leading-relaxed max-w-lg">
                  Advanced AI-powered threat detection that protects your system from spyware, malware, 
                  and advanced persistent threats in real-time.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg"
                  onClick={() => navigate('/dashboard')}
                  className="bg-gradient-primary hover:bg-gradient-primary/90 shadow-shadow-glow-primary text-lg px-8 py-4 animate-glow-pulse"
                >
                  <Shield className="w-5 h-5 mr-2" />
                  Start Protection Now
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
                
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-glass-border bg-glass-bg hover:bg-glass-highlight text-lg px-8 py-4"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Watch Demo
                </Button>
              </div>

              {/* Live Stats */}
              <div className="grid grid-cols-2 gap-4 pt-8">
                {stats.map((stat, index) => (
                  <div 
                    key={index}
                    className={`transition-all duration-500 ${
                      currentStat === index ? 'scale-105 opacity-100' : 'scale-100 opacity-70'
                    }`}
                  >
                    <Card className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass">
                      <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-50" />
                      <CardContent className="relative p-4 text-center">
                        <div className="flex items-center justify-center mb-2 text-security-accent">
                          {stat.icon}
                        </div>
                        <div className="text-2xl font-bold text-security-foreground">{stat.value}</div>
                        <div className="text-sm text-security-muted">{stat.label}</div>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Image */}
            <div className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-security-accent/20 to-live-pulse/20 rounded-3xl blur-3xl animate-glow-pulse" />
                <img 
                  src={dashboardPreview}
                  alt="Security Dashboard Preview"
                  className="relative z-10 w-full rounded-3xl shadow-shadow-glass border border-glass-border backdrop-blur-md"
                />
                
                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 p-3 bg-glass-bg rounded-2xl border border-glass-border shadow-shadow-glass animate-float">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-live-pulse rounded-full animate-live-pulse" />
                    <span className="text-sm font-medium text-security-foreground">Live Protection</span>
                  </div>
                </div>
                
                <div className="absolute -bottom-4 -left-4 p-3 bg-glass-bg rounded-2xl border border-glass-border shadow-shadow-glass animate-float-reverse">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-live-pulse" />
                    <span className="text-sm font-medium text-security-foreground">99.9% Detection</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6 text-security-accent" />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="bg-security-accent/20 text-security-accent border-security-accent/30 mb-4">
              Advanced Features
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold text-security-foreground mb-6">
              Why Choose Our <span className="bg-gradient-to-r from-security-accent to-live-pulse bg-clip-text text-transparent">Protection</span>
            </h2>
            <p className="text-xl text-security-muted max-w-3xl mx-auto">
              Experience the next generation of cybersecurity with our cutting-edge threat detection and protection systems.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={index}
                className="group relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass hover:shadow-shadow-glow-primary transition-all duration-500 hover:scale-105"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-30 group-hover:opacity-50 transition-opacity" />
                <CardContent className="relative p-8">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-security-accent/20 rounded-2xl group-hover:scale-110 transition-transform">
                      {feature.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-bold text-security-foreground">{feature.title}</h3>
                        <Badge className="bg-live-pulse/20 text-live-pulse text-xs">
                          {feature.highlight}
                        </Badge>
                      </div>
                      <p className="text-security-muted leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 relative bg-gradient-to-r from-security-card to-security-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-security-foreground mb-6">
              Trusted by <span className="bg-gradient-to-r from-security-accent to-live-pulse bg-clip-text text-transparent">Security Experts</span>
            </h2>
            <p className="text-xl text-security-muted">See what cybersecurity professionals say about our platform</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={index}
                className="relative overflow-hidden backdrop-blur-md bg-glass-bg border-glass-border shadow-shadow-glass hover:shadow-shadow-glow-primary transition-all duration-500"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent opacity-30" />
                <CardContent className="relative p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-live-warning text-live-warning" />
                    ))}
                  </div>
                  <p className="text-security-muted mb-6 italic">"{testimonial.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-security-accent/20 rounded-full flex items-center justify-center text-2xl">
                      {testimonial.image}
                    </div>
                    <div>
                      <p className="font-semibold text-security-foreground">{testimonial.name}</p>
                      <p className="text-sm text-security-muted">{testimonial.role}</p>
                      <p className="text-xs text-security-accent">{testimonial.company}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-security-accent/10 to-live-pulse/10" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <div className="p-12 rounded-3xl backdrop-blur-md bg-glass-bg border border-glass-border shadow-shadow-glass">
            <img 
              src={securityShield}
              alt="Security Shield"
              className="w-24 h-24 mx-auto mb-8 rounded-2xl shadow-shadow-glow-primary"
            />
            <h2 className="text-4xl lg:text-5xl font-bold text-security-foreground mb-6">
              Ready to Secure Your System?
            </h2>
            <p className="text-xl text-security-muted mb-8 max-w-2xl mx-auto">
              Join millions of users who trust our advanced threat protection. 
              Start your free trial today and experience bulletproof security.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                onClick={() => navigate('/dashboard')}
                className="bg-gradient-primary hover:bg-gradient-primary/90 shadow-shadow-glow-primary text-lg px-8 py-4"
              >
                <Shield className="w-5 h-5 mr-2" />
                Start Free Trial
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-glass-border bg-glass-bg hover:bg-glass-highlight text-lg px-8 py-4"
              >
                Contact Sales
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-glass-border bg-security-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-3 mb-4 md:mb-0">
              <div className="p-2 bg-security-accent/20 rounded-lg">
                <Shield className="h-6 w-6 text-security-accent" />
              </div>
              <span className="text-lg font-bold text-security-foreground">System Spyware Detection</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-security-muted">
              <span>© 2024 All rights reserved</span>
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;