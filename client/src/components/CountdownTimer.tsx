import { useEffect, useState } from "react";

interface CountdownTimerProps {
  endDate: Date;
  onExpired?: () => void;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
}

export default function CountdownTimer({ endDate, onExpired }: CountdownTimerProps) {
  const [timeRemaining, setTimeRemaining] = useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isExpired: false,
  });

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const end = new Date(endDate).getTime();
      const difference = end - now;

      if (difference <= 0) {
        setTimeRemaining({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isExpired: true,
        });
        if (onExpired) {
          onExpired();
        }
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeRemaining({
        days,
        hours,
        minutes,
        seconds,
        isExpired: false,
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [endDate, onExpired]);

  if (timeRemaining.isExpired) {
    return (
      <div className="text-center text-red-500 font-semibold">
        Oferta Expirada
      </div>
    );
  }

  return (
    <div className="flex gap-2 justify-center">
      <div className="bg-red-500 text-white rounded px-3 py-1 text-center min-w-12">
        <div className="text-lg font-bold">{String(timeRemaining.days).padStart(2, "0")}</div>
        <div className="text-xs">Dias</div>
      </div>
      <div className="bg-red-500 text-white rounded px-3 py-1 text-center min-w-12">
        <div className="text-lg font-bold">{String(timeRemaining.hours).padStart(2, "0")}</div>
        <div className="text-xs">Horas</div>
      </div>
      <div className="bg-red-500 text-white rounded px-3 py-1 text-center min-w-12">
        <div className="text-lg font-bold">{String(timeRemaining.minutes).padStart(2, "0")}</div>
        <div className="text-xs">Min</div>
      </div>
      <div className="bg-red-500 text-white rounded px-3 py-1 text-center min-w-12">
        <div className="text-lg font-bold">{String(timeRemaining.seconds).padStart(2, "0")}</div>
        <div className="text-xs">Seg</div>
      </div>
    </div>
  );
}
