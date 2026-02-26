import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, Sun, Cloud, CloudRain, Wallet, Utensils, Bus, Ticket, Hotel, Star, Leaf } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import Navbar from "@/components/Navbar";

const weatherIcons: Record<string, typeof Sun> = { sunny: Sun, cloudy: Cloud, rainy: CloudRain };

const itineraryData = {
  destination: "Jaipur",
  days: 3,
  budget: { total: 15000, spent: 12800 },
  weather: [
    { day: 1, condition: "sunny", temp: "34°C" },
    { day: 2, condition: "sunny", temp: "32°C" },
    { day: 3, condition: "cloudy", temp: "30°C" },
  ],
  budgetBreakdown: [
    { name: "Stay", value: 4500, color: "hsl(168, 55%, 38%)" },
    { name: "Food", value: 3200, color: "hsl(32, 80%, 55%)" },
    { name: "Transport", value: 2100, color: "hsl(200, 60%, 45%)" },
    { name: "Activities", value: 3000, color: "hsl(15, 75%, 55%)" },
  ],
  days_detail: [
    {
      day: 1,
      title: "Heritage & Royalty",
      activities: [
        { time: "9:00 AM", name: "Amber Fort", type: "attraction", cost: 500, duration: "2.5 hrs", crowd: "low", rating: 4.7 },
        { time: "12:00 PM", name: "Lunch at LMB", type: "food", cost: 400, duration: "1 hr", crowd: "medium", rating: 4.5 },
        { time: "2:00 PM", name: "City Palace", type: "attraction", cost: 700, duration: "2 hrs", crowd: "medium", rating: 4.6 },
        { time: "5:00 PM", name: "Hawa Mahal Sunset", type: "attraction", cost: 200, duration: "1 hr", crowd: "low", rating: 4.8 },
        { time: "7:30 PM", name: "Dinner at Chokhi Dhani", type: "food", cost: 800, duration: "2 hrs", crowd: "high", rating: 4.4 },
      ],
    },
    {
      day: 2,
      title: "Culture & Shopping",
      activities: [
        { time: "8:30 AM", name: "Nahargarh Fort Trek", type: "attraction", cost: 200, duration: "2 hrs", crowd: "low", rating: 4.5 },
        { time: "11:00 AM", name: "Albert Hall Museum", type: "attraction", cost: 150, duration: "1.5 hrs", crowd: "low", rating: 4.3 },
        { time: "1:00 PM", name: "Rawat Mishtan Bhandar", type: "food", cost: 300, duration: "1 hr", crowd: "medium", rating: 4.6 },
        { time: "3:00 PM", name: "Johari Bazaar Shopping", type: "shopping", cost: 2000, duration: "2.5 hrs", crowd: "high", rating: 4.2 },
        { time: "7:00 PM", name: "Rooftop Dinner", type: "food", cost: 600, duration: "1.5 hrs", crowd: "low", rating: 4.7 },
      ],
    },
    {
      day: 3,
      title: "Hidden Gems & Farewell",
      activities: [
        { time: "7:00 AM", name: "Panna Meena ka Kund", type: "attraction", cost: 0, duration: "1 hr", crowd: "low", rating: 4.8 },
        { time: "9:00 AM", name: "Galtaji Temple", type: "attraction", cost: 100, duration: "1.5 hrs", crowd: "low", rating: 4.4 },
        { time: "11:30 AM", name: "Tapri Central Café", type: "food", cost: 250, duration: "1 hr", crowd: "medium", rating: 4.5 },
        { time: "1:00 PM", name: "Jantar Mantar", type: "attraction", cost: 200, duration: "1.5 hrs", crowd: "medium", rating: 4.6 },
        { time: "4:00 PM", name: "Departure", type: "travel", cost: 0, duration: "-", crowd: "low", rating: 0 },
      ],
    },
  ],
};

const crowdColors: Record<string, string> = {
  low: "bg-primary/20 text-primary",
  medium: "bg-secondary/20 text-secondary",
  high: "bg-destructive/20 text-destructive",
};

const typeIcons: Record<string, typeof MapPin> = {
  attraction: MapPin,
  food: Utensils,
  shopping: Ticket,
  travel: Bus,
};

const ItineraryDashboard = () => {
  const [activeDay, setActiveDay] = useState(0);
  const data = itineraryData;
  const dayDetail = data.days_detail[activeDay];
  const budgetPercent = Math.round((data.budget.spent / data.budget.total) * 100);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-12">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="hero-gradient rounded-xl p-2"><MapPin className="h-5 w-5 text-primary-foreground" /></div>
            <h1 className="font-heading text-3xl md:text-4xl font-bold">{data.destination}</h1>
            <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium">
              {data.days} Days
            </span>
          </div>
          <p className="text-muted-foreground ml-12">AI-generated itinerary • Budget Traveler • History & Food</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Day tabs */}
            <div className="flex gap-3">
              {data.days_detail.map((d, i) => {
                const W = weatherIcons[data.weather[i].condition];
                return (
                  <button
                    key={i}
                    onClick={() => setActiveDay(i)}
                    className={`flex-1 glass-card rounded-xl p-4 text-left transition-all ${
                      activeDay === i ? "ring-2 ring-primary" : ""
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <span className="text-xs text-muted-foreground">Day {d.day}</span>
                      <W className="h-4 w-4 text-secondary" />
                    </div>
                    <p className="font-heading font-semibold text-sm mt-1">{d.title}</p>
                    <p className="text-xs text-muted-foreground">{data.weather[i].temp}</p>
                  </button>
                );
              })}
            </div>

            {/* Timeline */}
            <motion.div
              key={activeDay}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card rounded-2xl p-6"
            >
              <h3 className="font-heading text-lg font-semibold mb-6">
                Day {dayDetail.day} — {dayDetail.title}
              </h3>
              <div className="space-y-1">
                {dayDetail.activities.map((act, i) => {
                  const Icon = typeIcons[act.type] || MapPin;
                  return (
                    <div key={i} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="hero-gradient rounded-full p-2">
                          <Icon className="h-4 w-4 text-primary-foreground" />
                        </div>
                        {i < dayDetail.activities.length - 1 && (
                          <div className="w-0.5 h-full bg-border my-1 min-h-[40px]" />
                        )}
                      </div>
                      <div className="flex-1 pb-6">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-heading font-semibold">{act.name}</p>
                            <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{act.time}</span>
                              <span>{act.duration}</span>
                              {act.rating > 0 && (
                                <span className="flex items-center gap-0.5"><Star className="h-3 w-3 text-secondary" />{act.rating}</span>
                              )}
                            </div>
                          </div>
                          <div className="text-right">
                            {act.cost > 0 && <p className="font-heading font-semibold text-sm">₹{act.cost}</p>}
                            <span className={`text-xs px-2 py-0.5 rounded-full ${crowdColors[act.crowd]}`}>
                              {act.crowd}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Budget */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-heading font-semibold mb-4 flex items-center gap-2">
                <Wallet className="h-4 w-4 text-primary" /> Budget Tracker
              </h3>
              <div className="relative w-40 h-40 mx-auto mb-4">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={data.budgetBreakdown}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={65}
                      dataKey="value"
                      strokeWidth={2}
                    >
                      {data.budgetBreakdown.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-heading text-xl font-bold">{budgetPercent}%</span>
                  <span className="text-xs text-muted-foreground">used</span>
                </div>
              </div>
              <div className="space-y-2">
                {data.budgetBreakdown.map((b) => (
                  <div key={b.name} className="flex justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ background: b.color }} />
                      <span className="text-muted-foreground">{b.name}</span>
                    </div>
                    <span className="font-medium">₹{b.value.toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-border flex justify-between">
                <span className="text-sm text-muted-foreground">Remaining</span>
                <span className="font-heading font-bold text-primary">
                  ₹{(data.budget.total - data.budget.spent).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Eco Score */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-heading font-semibold mb-3 flex items-center gap-2">
                <Leaf className="h-4 w-4 text-primary" /> Eco Score
              </h3>
              <div className="flex items-center gap-3">
                <div className="hero-gradient rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="text-primary-foreground font-heading font-bold">A</span>
                </div>
                <div>
                  <p className="font-heading font-semibold">Low Carbon Trip</p>
                  <p className="text-xs text-muted-foreground">Using local transport & eco-stays</p>
                </div>
              </div>
            </div>

            {/* Local Tips */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-heading font-semibold mb-3">💡 Local Tips</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Visit Amber Fort before 10 AM to avoid crowds</li>
                <li>• Try Dal Baati Churma at local dhabas for authentic taste</li>
                <li>• Bargain at Johari Bazaar — start at 50% of quoted price</li>
                <li>• Carry cash, many small shops don't accept cards</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItineraryDashboard;
