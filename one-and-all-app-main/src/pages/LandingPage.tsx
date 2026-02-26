import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, MapPin, Clock, Wallet, CloudSun, Compass } from "lucide-react";
import heroImage from "@/assets/hero-travel.jpg";

const features = [
  { icon: Sparkles, title: "AI-Powered Plans", desc: "Get personalized day-by-day itineraries in under 5 minutes" },
  { icon: MapPin, title: "Smart Routing", desc: "Optimized routes between activities, saving you time and money" },
  { icon: Clock, title: "Crowd Prediction", desc: "Visit attractions at the best times, skip the queues" },
  { icon: Wallet, title: "Budget Tracking", desc: "Real-time spending breakdown with cost-saving suggestions" },
  { icon: CloudSun, title: "Weather Adaptive", desc: "Auto-adjusts plans based on weather forecasts" },
  { icon: Compass, title: "Local Insights", desc: "Discover hidden gems and authentic local experiences" },
];

const destinations = [
  { name: "Jaipur", tag: "Heritage", budget: "₹15,000", days: "3 Days" },
  { name: "Goa", tag: "Beach", budget: "₹30,000", days: "4 Days" },
  { name: "Kerala", tag: "Nature", budget: "₹50,000", days: "5 Days" },
];

const LandingPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Travel destinations" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/60" />
          <div className="absolute inset-0 iso-pattern opacity-30" />
        </div>
        <div className="relative container mx-auto px-4 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block hero-gradient text-primary-foreground px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
              AI-Powered Travel Planning
            </span>
            <h1 className="font-heading text-5xl md:text-7xl font-bold text-primary-foreground leading-tight mb-6">
              Plan Your Perfect
              <br />
              <span className="text-secondary">Yatra</span> in Minutes
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-lg">
              Stop spending 38+ hours on trip research. YatraAI creates personalized,
              budget-optimized itineraries powered by artificial intelligence.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/plan"
                className="hero-gradient text-primary-foreground px-8 py-3.5 rounded-xl text-base font-semibold hover:opacity-90 transition-all elevated-shadow"
              >
                Start Planning Free
              </Link>
              <a
                href="#features"
                className="bg-primary-foreground/10 backdrop-blur border border-primary-foreground/20 text-primary-foreground px-8 py-3.5 rounded-xl text-base font-semibold hover:bg-primary-foreground/20 transition-all"
              >
                See How It Works
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 iso-pattern">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Why YatraAI</span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mt-3 mb-4">
              Travel Planning, <span className="text-gradient">Reimagined</span>
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              Six powerful features working together to create your ideal travel experience
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-2xl p-6 hover:scale-[1.02] transition-transform"
              >
                <div className="hero-gradient w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <f.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-heading text-lg font-semibold mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Destinations */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-secondary font-semibold text-sm uppercase tracking-wider">Popular Trips</span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mt-3">
              Try a Demo <span className="text-gradient">Itinerary</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {destinations.map((d, i) => (
              <motion.div
                key={d.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <Link
                  to="/itinerary"
                  className="block glass-card rounded-2xl overflow-hidden group hover:scale-[1.02] transition-transform"
                >
                  <div className="hero-gradient p-8 text-center">
                    <MapPin className="h-10 w-10 text-primary-foreground mx-auto mb-3" />
                    <h3 className="font-heading text-2xl font-bold text-primary-foreground">{d.name}</h3>
                    <span className="text-primary-foreground/80 text-sm">{d.tag}</span>
                  </div>
                  <div className="p-5 flex justify-between items-center">
                    <div>
                      <p className="text-sm text-muted-foreground">Budget</p>
                      <p className="font-heading font-semibold">{d.budget}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Duration</p>
                      <p className="font-heading font-semibold">{d.days}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="hero-gradient rounded-3xl p-12 md:p-20 text-center"
          >
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
              Ready to Plan Your Next Adventure?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-md mx-auto">
              Join thousands of travelers who save hours of planning time with YatraAI
            </p>
            <Link
              to="/plan"
              className="inline-block bg-primary-foreground text-primary px-8 py-3.5 rounded-xl text-base font-semibold hover:opacity-90 transition-all"
            >
              Start Planning Now
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2026 YatraAI — Built by Team 3 Idiots</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
