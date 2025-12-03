import { useState } from "react";
import { format } from "date-fns";
import { useLogStore } from "@/lib/store";
import { LogCard } from "@/components/log-card";
import { Separator } from "@/components/ui/separator";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { CloudSnow, Wind, MapPin, History, CalendarDays, ChevronRight, Check } from "lucide-react";
import logoImage from "@assets/generated_images/minimalist_snow_shovel_and_salt_shaker_icon_in_slate_blue_and_orange.png";
import { HourlyForecast } from "@/components/hourly-forecast";
import { TeamAlerts } from "@/components/team-alerts";
import { VolunteerDrawer } from "@/components/volunteer-drawer";

export default function Home() {
  const { entries, addEntry, getEntryForSlot } = useLogStore();
  const [currentDate] = useState(new Date());
  const formattedDate = format(currentDate, "yyyy-MM-dd");
  const displayDate = format(currentDate, "EEEE, MMMM do");

  const timeSlots = ["06:00 AM", "12:00 PM", "04:00 PM"] as const;

  return (
    <div className="min-h-screen pb-20 bg-slate-50/30 dark:bg-slate-950">
      {/* Header */}
      <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-10 border-b border-border/40">
        <div className="container max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden border border-border">
              <img src={logoImage} alt="FrostLog" className="w-8 h-8 object-contain" />
            </div>
            <div>
              <h1 className="text-xl font-display font-bold text-primary leading-none">FrostLog</h1>
              <p className="text-xs text-muted-foreground font-medium tracking-wider uppercase">Maintenance Tracker</p>
            </div>
          </div>
          <div className="text-right hidden md:block">
            <div className="text-xs font-mono text-muted-foreground">{format(currentDate, "HH:mm")}</div>
            <div className="flex items-center text-xs text-accent font-bold">
              <MapPin className="w-3 h-3 mr-1" /> Site A
            </div>
          </div>
        </div>
      </header>

      <main className="container max-w-4xl mx-auto px-4 py-6 space-y-6">
        <TeamAlerts />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Weather Widget (Main) */}
          <div className="md:col-span-2 space-y-6">
            <section className="bg-gradient-to-br from-primary to-slate-800 rounded-xl p-6 text-white shadow-lg relative overflow-hidden min-h-[200px] flex flex-col justify-between">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <CloudSnow className="w-40 h-40" />
              </div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-xl font-display font-medium opacity-90">{displayDate}</h2>
                  <div className="bg-white/20 backdrop-blur-sm px-2 py-1 rounded text-xs font-mono">
                    Site A
                  </div>
                </div>
                <div className="flex items-end gap-6">
                  <div className="text-6xl font-bold font-mono tracking-tighter">-4°C</div>
                  <div className="space-y-1 pb-2">
                    <div className="flex items-center text-base font-medium">
                      <CloudSnow className="w-5 h-5 mr-2" /> Light Snow
                    </div>
                    <div className="flex items-center text-sm opacity-80">
                      <Wind className="w-4 h-4 mr-2" /> 15 km/h NW
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Hourly Forecast */}
            <HourlyForecast />
          </div>

          {/* Stats / Summary Side Panel */}
          <div className="md:col-span-1 space-y-4">
            <div className="bg-white dark:bg-slate-900 rounded-xl p-5 border shadow-sm h-full">
              <h3 className="font-display font-semibold text-lg mb-4 flex items-center gap-2">
                <CalendarDays className="w-5 h-5 text-primary" />
                Status Today
              </h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-border/50">
                  <span className="text-sm text-muted-foreground">Shifts Covered</span>
                  <span className="font-mono font-bold">
                    {entries.filter(e => e.date === formattedDate).length}/{timeSlots.length}
                  </span>
                </div>
                
                <div className="space-y-2">
                  <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Next Shift</div>
                  <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-border/50">
                    <div className="flex justify-between items-center">
                      <span className="font-display font-bold text-lg">04:00 PM</span>
                      <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full">Open</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Needs volunteer</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-2" />

        {/* Horizontal Timeline of Logs */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-xl text-foreground flex items-center gap-2">
              Shift Logs
            </h2>
            <div className="flex gap-2">
               {/* Legend */}
               <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-green-500 mr-1"></span> Done</span>
                  <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-blue-500 mr-1"></span> Assigned</span>
                  <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-orange-400 mr-1"></span> Open</span>
               </div>
            </div>
          </div>

          <ScrollArea className="w-full whitespace-nowrap pb-4">
            <div className="flex space-x-4 p-1">
              {timeSlots.map((slot) => (
                <div key={slot} className="w-[350px] flex-none">
                  <LogCard 
                    timeSlot={slot}
                    date={formattedDate}
                    existingEntry={getEntryForSlot(formattedDate, slot)}
                    onSave={addEntry}
                  />
                </div>
              ))}
              
              {/* Add a dummy "Tomorrow" card to show horizontal continuation */}
              <div className="w-[100px] flex items-center justify-center opacity-50">
                <div className="flex flex-col items-center text-muted-foreground">
                  <ChevronRight className="w-8 h-8" />
                  <span className="text-xs font-medium">Tomorrow</span>
                </div>
              </div>
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </section>

        {/* Recent History Table */}
        <section className="mt-8 mb-20">
          <div className="flex items-center gap-2 mb-4 text-muted-foreground">
            <History className="w-5 h-5" />
            <h3 className="font-display font-semibold">Activity Log</h3>
          </div>
          
          <div className="rounded-lg border bg-white dark:bg-slate-900 overflow-hidden">
            {entries.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground text-sm">
                No logs recorded yet. Start by volunteering for a shift above.
              </div>
            ) : (
              <div className="divide-y divide-border/50">
                {entries.slice(0, 5).map((entry) => (
                  <div key={entry.id} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="font-medium text-foreground flex items-center gap-2">
                          {format(new Date(entry.date), "MMM d")} • {entry.timeSlot}
                          {entry.volunteerName && <span className={
                            "text-xs px-2 py-0.5 rounded-full border " + 
                            (entry.volunteerStatus === 'assigned' 
                              ? "bg-blue-50 text-blue-700 border-blue-100" 
                              : "bg-orange-50 text-orange-700 border-orange-100")
                          }>
                             {entry.volunteerStatus === 'assigned' ? '👤' : '⏳'} {entry.volunteerName}
                          </span>}
                        </div>
                        <div className="text-sm text-muted-foreground mt-1 flex gap-3">
                          {entry.shoveled && <span className="flex items-center text-primary"><Check className="w-3 h-3 mr-1" /> Shoveled</span>}
                          {entry.salted && <span className="flex items-center text-primary"><Check className="w-3 h-3 mr-1" /> Salted</span>}
                          {!entry.shoveled && !entry.salted && !entry.volunteerName && <span className="italic">No action taken</span>}
                        </div>
                        {entry.notes && <p className="text-xs text-muted-foreground mt-2 pl-2 border-l-2 border-border">"{entry.notes}"</p>}
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-mono text-muted-foreground">
                          {entry.timestamp ? format(entry.timestamp, "HH:mm") : ""}
                        </div>
                        <div className="flex gap-1 mt-2 justify-end">
                           {entry.beforeImage && <div className="w-6 h-6 bg-slate-200 rounded border border-white shadow-sm overflow-hidden"><img src={entry.beforeImage} className="w-full h-full object-cover" /></div>}
                           {entry.afterImage && <div className="w-6 h-6 bg-primary/20 rounded border border-white shadow-sm overflow-hidden"><img src={entry.afterImage} className="w-full h-full object-cover" /></div>}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      
      <VolunteerDrawer />
    </div>
  );
}
