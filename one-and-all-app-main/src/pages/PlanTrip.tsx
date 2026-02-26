import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Calendar, Wallet, Heart, Users, ArrowRight, ArrowLeft, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";

const interests = ["🏛️ History", "🍜 Food", "🏄 Adventure", "🛍️ Shopping", "🌿 Nature", "🎭 Culture", "📸 Photography", "🧘 Wellness"];
const travelStyles = ["Budget", "Mid-Range", "Luxury"];

const PlanTrip = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    destination: "",
    startDate: "",
    endDate: "",
    budget: 25000,
    interests: [] as string[],
    travelers: 2,
    style: "Mid-Range",
  });

  const toggleInterest = (interest: string) => {
    setForm((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleGenerate = () => {
    navigate("/itinerary");
  };

  const steps = [
    // Step 0: Destination
    <motion.div key="dest" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
      <div className="flex items-center gap-3 mb-6">
        <div className="hero-gradient rounded-xl p-2.5"><MapPin className="h-5 w-5 text-primary-foreground" /></div>
        <h2 className="font-heading text-2xl font-bold">Where do you want to go?</h2>
      </div>
      <input
        type="text"
        placeholder="Search destination... (e.g., Jaipur, Goa, Kerala)"
        value={form.destination}
        onChange={(e) => setForm({ ...form, destination: e.target.value })}
        className="w-full bg-muted border border-border rounded-xl px-5 py-4 text-base focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
      />
      <div className="mt-4 flex flex-wrap gap-2">
        {["Jaipur", "Goa", "Kerala", "Manali", "Udaipur"].map((d) => (
          <button
            key={d}
            onClick={() => setForm({ ...form, destination: d })}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              form.destination === d
                ? "hero-gradient text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-accent"
            }`}
          >
            {d}
          </button>
        ))}
      </div>
    </motion.div>,

    // Step 1: Dates
    <motion.div key="dates" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
      <div className="flex items-center gap-3 mb-6">
        <div className="hero-gradient rounded-xl p-2.5"><Calendar className="h-5 w-5 text-primary-foreground" /></div>
        <h2 className="font-heading text-2xl font-bold">When are you traveling?</h2>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm text-muted-foreground mb-1.5 block">Start Date</label>
          <input
            type="date"
            value={form.startDate}
            onChange={(e) => setForm({ ...form, startDate: e.target.value })}
            className="w-full bg-muted border border-border rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
        <div>
          <label className="text-sm text-muted-foreground mb-1.5 block">End Date</label>
          <input
            type="date"
            value={form.endDate}
            onChange={(e) => setForm({ ...form, endDate: e.target.value })}
            className="w-full bg-muted border border-border rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
      </div>
      <div className="mt-6">
        <div className="flex items-center gap-3 mb-3">
          <Users className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Number of travelers</span>
        </div>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => setForm({ ...form, travelers: n })}
              className={`w-12 h-12 rounded-xl font-semibold transition-all ${
                form.travelers === n ? "hero-gradient text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
    </motion.div>,

    // Step 2: Budget & Style
    <motion.div key="budget" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
      <div className="flex items-center gap-3 mb-6">
        <div className="hero-gradient rounded-xl p-2.5"><Wallet className="h-5 w-5 text-primary-foreground" /></div>
        <h2 className="font-heading text-2xl font-bold">What's your budget?</h2>
      </div>
      <div className="mb-6">
        <div className="flex justify-between mb-2">
          <span className="text-sm text-muted-foreground">Budget per person</span>
          <span className="font-heading font-bold text-primary">₹{form.budget.toLocaleString()}</span>
        </div>
        <input
          type="range"
          min="5000"
          max="200000"
          step="5000"
          value={form.budget}
          onChange={(e) => setForm({ ...form, budget: Number(e.target.value) })}
          className="w-full accent-primary"
        />
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>₹5,000</span><span>₹2,00,000</span>
        </div>
      </div>
      <div>
        <p className="text-sm text-muted-foreground mb-3">Travel Style</p>
        <div className="flex gap-3">
          {travelStyles.map((s) => (
            <button
              key={s}
              onClick={() => setForm({ ...form, style: s })}
              className={`flex-1 py-3 rounded-xl font-medium text-sm transition-all ${
                form.style === s ? "hero-gradient text-primary-foreground" : "bg-muted text-muted-foreground"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </motion.div>,

    // Step 3: Interests
    <motion.div key="interests" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
      <div className="flex items-center gap-3 mb-6">
        <div className="hero-gradient rounded-xl p-2.5"><Heart className="h-5 w-5 text-primary-foreground" /></div>
        <h2 className="font-heading text-2xl font-bold">What are you interested in?</h2>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {interests.map((interest) => (
          <button
            key={interest}
            onClick={() => toggleInterest(interest)}
            className={`px-4 py-3.5 rounded-xl text-sm font-medium text-left transition-all ${
              form.interests.includes(interest)
                ? "hero-gradient text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-accent"
            }`}
          >
            {interest}
          </button>
        ))}
      </div>
    </motion.div>,
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-xl mx-auto">
          {/* Progress */}
          <div className="flex gap-2 mb-8">
            {[0, 1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-1.5 flex-1 rounded-full transition-all ${
                  s <= step ? "hero-gradient" : "bg-muted"
                }`}
              />
            ))}
          </div>

          <div className="glass-card rounded-2xl p-8">
            <AnimatePresence mode="wait">{steps[step]}</AnimatePresence>

            <div className="flex justify-between mt-8">
              <button
                onClick={() => setStep(Math.max(0, step - 1))}
                disabled={step === 0}
                className="flex items-center gap-2 text-sm text-muted-foreground disabled:opacity-30 hover:text-foreground transition-colors"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              {step < 3 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  className="hero-gradient text-primary-foreground px-6 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity"
                >
                  Next <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  onClick={handleGenerate}
                  className="hero-gradient text-primary-foreground px-6 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <Sparkles className="h-4 w-4" /> Generate Itinerary
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlanTrip;
