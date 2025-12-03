import { useState } from "react";
import { format } from "date-fns";
import { useLogStore } from "@/lib/store";
import { LogCard } from "@/components/log-card";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CloudSnow, Thermometer, Wind, MapPin, History, CalendarDays } from "lucide-react";
import logoImage from "@assets/generated_images/minimalist_snow_shovel_and_salt_shaker_icon_in_slate_blue_and_orange.png";

export default function Home() {
  const { entries, addEntry, getEntryForSlot } = useLogStore();
  const [currentDate] = useState(new Date());
  const formattedDate = format(currentDate, "yyyy-MM-dd");
  const displayDate = format(currentDate, "EEEE, MMMM do");

  const timeSlots = ["06:00 AM", "12:00 PM", "04:00 PM"] as const;

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-10 border-b border-border/40">
        <div className="container max-w-md mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden border border-border">
              <img src={logoImage} alt="FrostLog" className="w-8 h-8 object-contain" />
            </div>
            <div>
              <h1 className="text-xl font-display font-bold text-primary leading-none">FrostLog</h1>
              <p className="text-xs text-muted-foreground font-medium tracking-wider uppercase">Maintenance Tracker</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs font-mono text-muted-foreground">{format(currentDate, "HH:mm")}</div>
            <div className="flex items-center text-xs text-accent font-bold">
              <MapPin className="w-3 h-3 mr-1" /> Site A
            </div>
          </div>
        </div>
      </header>

      <main className="container max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Weather Widget (Mock) */}
        <section className="bg-gradient-to-br from-primary to-slate-800 rounded-xl p-5 text-white shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <CloudSnow className="w-32 h-32" />
          </div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-display">{displayDate}</h2>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-4xl font-bold font-mono">-4°C</div>
              <div className="space-y-1">
                <div className="flex items-center text-sm opacity-90">
                  <CloudSnow className="w-4 h-4 mr-2" /> Light Snow
                </div>
                <div className="flex items-center text-sm opacity-90">
                  <Wind className="w-4 h-4 mr-2" /> 15 km/h NW
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center justify-between px-1">
          <h2 className="font-display font-semibold text-lg text-foreground flex items-center gap-2">
            <CalendarDays className="w-5 h-5 text-muted-foreground" />
            Today's Shifts
          </h2>
          <span className="text-xs bg-slate-200 dark:bg-slate-800 px-2 py-1 rounded text-muted-foreground font-mono">
            {entries.filter(e => e.date === formattedDate).length}/{timeSlots.length}
          </span>
        </div>

        {/* Log Cards */}
        <section className="space-y-4">
          {timeSlots.map((slot) => (
            <LogCard 
              key={slot}
              timeSlot={slot}
              date={formattedDate}
              existingEntry={getEntryForSlot(formattedDate, slot)}
              onSave={addEntry}
            />
          ))}
        </section>

        <Separator className="my-8" />

        {/* Recent History Preview */}
        <section>
          <div className="flex items-center gap-2 mb-4 text-muted-foreground">
            <History className="w-5 h-5" />
            <h3 className="font-display font-semibold">Recent Activity</h3>
          </div>
          
          <ScrollArea className="h-[200px] rounded-lg border bg-white dark:bg-slate-900 p-4">
            {entries.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground text-sm">
                No logs recorded yet.
              </div>
            ) : (
              <div className="space-y-4">
                {entries.slice(0, 5).map((entry) => (
                  <div key={entry.id} className="flex items-start justify-between text-sm border-b border-border/50 last:border-0 pb-3 last:pb-0">
                    <div>
                      <div className="font-medium text-foreground">
                        {format(new Date(entry.date), "MMM d")} • {entry.timeSlot}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {entry.shoveled && <span className="mr-2 text-primary">✓ Shoveled</span>}
                        {entry.salted && <span className="text-primary">✓ Salted</span>}
                        {!entry.shoveled && !entry.salted && <span className="text-muted-foreground italic">No action taken</span>}
                      </div>
                    </div>
                    <div className="text-xs text-muted-foreground font-mono">
                      {entry.timestamp ? format(entry.timestamp, "HH:mm") : ""}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
        </section>
      </main>
    </div>
  );
}
