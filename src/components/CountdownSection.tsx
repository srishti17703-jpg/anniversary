import { useEffect, useState } from 'react';
import { Heart, Calendar, Clock, Timer, Hourglass } from 'lucide-react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const CountdownSection = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    // Set anniversary date - you can change this
    const anniversaryDate = new Date('2025-02-14T00:00:00');

    const calculateTimeLeft = () => {
      const now = new Date();
      const difference = anniversaryDate.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeUnits = [
    { label: 'Days', value: timeLeft.days, icon: Calendar, color: 'bg-rose-light' },
    { label: 'Hours', value: timeLeft.hours, icon: Clock, color: 'bg-lavender-light' },
    { label: 'Minutes', value: timeLeft.minutes, icon: Timer, color: 'bg-baby-blue-light' },
    { label: 'Seconds', value: timeLeft.seconds, icon: Hourglass, color: 'bg-peach' },
  ];

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="text-center mb-8 animate-fade-in-up">
        <h2 className="text-4xl md:text-5xl font-romantic text-foreground mb-2 flex items-center justify-center gap-2">
          Our Anniversary is Coming! <Heart className="w-8 h-8 text-primary fill-primary animate-pulse-heart" />
        </h2>
        <p className="text-lg text-muted-foreground font-body">
          The countdown to our special day
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-2xl w-full">
        {timeUnits.map((unit, index) => (
          <div
            key={unit.label}
            className={`${unit.color} rounded-2xl p-4 md:p-6 shadow-card text-center transform hover:scale-105 transition-transform duration-300 animate-scale-in`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <unit.icon className="w-6 h-6 mx-auto mb-2 text-foreground/70" />
            <div className="text-4xl md:text-5xl font-bold text-foreground font-body">
              {String(unit.value).padStart(2, '0')}
            </div>
            <div className="text-sm text-muted-foreground mt-1 font-body">
              {unit.label}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-8 text-lg text-muted-foreground font-romantic flex items-center gap-2">
        Until our special day <Heart className="w-5 h-5 text-primary fill-primary" />
      </p>
    </section>
  );
};

export default CountdownSection;
