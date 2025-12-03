import { Cloud, CloudSnow, CloudRain, Sun, Wind } from "lucide-react";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";

export function HourlyForecast() {
  // Mock data for next 12 hours
  const hours = Array.from({ length: 12 }, (_, i) => {
    const d = new Date();
    d.setHours(d.getHours() + i + 1);
    return {
      time: d.getHours() + ":00",
      temp: Math.round(-4 + Math.random() * 3), // -4 to -1
      icon: i < 4 ? CloudSnow : i < 8 ? Cloud : Sun,
      precip: i < 4 ? "60%" : "10%",
      wind: "15km"
    };
  });

  return (
    <Card className="bg-white/50 dark:bg-slate-900/50 border-none shadow-sm p-4">
      <h3 className="text-sm font-medium text-muted-foreground mb-3 px-1">Hourly Forecast</h3>
      <ScrollArea className="w-full whitespace-nowrap pb-2">
        <div className="flex w-max space-x-4">
          {hours.map((hour, i) => (
            <div key={i} className="flex flex-col items-center space-y-2 p-2 rounded-lg hover:bg-white/50 dark:hover:bg-white/5 transition-colors min-w-[60px]">
              <span className="text-xs font-mono text-muted-foreground">{hour.time}</span>
              <hour.icon className="w-6 h-6 text-slate-600 dark:text-slate-300" />
              <span className="text-sm font-bold">{hour.temp}°</span>
              <div className="flex items-center text-[10px] text-blue-500 font-medium">
                <Wind className="w-3 h-3 mr-0.5" />
                {hour.wind}
              </div>
            </div>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </Card>
  );
}