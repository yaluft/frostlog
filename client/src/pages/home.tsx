import { useState } from "react";
import { format } from "date-fns";
import { useLogStore } from "@/lib/store";
import { LogCard } from "@/components/log-card";
import { TeamAlerts } from "@/components/team-alerts";
import { Button } from "@/components/ui/button";
import { useShiftAlert } from "@/hooks/use-shift-alert";
import bbsLogo from "@assets/generated_images/pixel_art_banner_text_frostlog_bbs_in_green_on_black.png";

export default function Home() {
  const { entries, addEntry, getEntryForSlot, getExtraEntries } = useLogStore();
  const [currentDate] = useState(new Date());
  const [showExtraForm, setShowExtraForm] = useState(false);
  
  // Hooks
  useShiftAlert();
  
  const formattedDate = format(currentDate, "yyyy-MM-dd");
  const displayDate = format(currentDate, "yyyy.MM.dd");

  const timeSlots = ["06:00 AM", "12:00 PM", "04:00 PM"] as const;
  const extraEntries = getExtraEntries(formattedDate);

  return (
    <div className="min-h-screen pb-20 font-mono p-2 sm:p-6 max-w-2xl mx-auto">
      {/* BBS Header */}
      <header className="mb-8 text-center border-b-4 border-double border-primary pb-4">
        <div className="w-full max-w-sm mx-auto mb-4 border-2 border-primary p-1">
           <img src={bbsLogo} alt="FROSTLOG BBS" className="w-full image-pixelated grayscale contrast-150" style={{filter: 'sepia(100%) hue-rotate(50deg) saturate(500%)'}} />
        </div>
        <div className="flex justify-between items-end px-2">
           <div className="text-left">
              <div className="text-xs text-primary/70">SYSTEM: ONLINE</div>
              <div className="text-xs text-primary/70">SITE: ALPHA_01</div>
           </div>
           <div className="text-right">
              <div className="text-xl font-bold text-accent animate-pulse">{format(currentDate, "HH:mm:ss")}</div>
              <div className="text-sm text-primary">{displayDate}</div>
           </div>
        </div>
      </header>

      <main className="space-y-8">
        {/* Weather Banner */}
        <section className="border-2 border-primary p-2 relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/10 z-0"></div>
          <div className="relative z-10 flex justify-between items-center">
             <div className="text-sm">
                <div>&gt; TEMP: -04 C</div>
                <div>&gt; COND: LGT_SNOW</div>
                <div>&gt; WIND: 15 KPH</div>
             </div>
             <div className="text-4xl font-display text-primary animate-pulse pr-4">
                ❄
             </div>
          </div>
        </section>

        <TeamAlerts />

        {/* Scheduled Shifts */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-primary pb-1 mb-4">
            <h2 className="font-display text-lg text-primary tracking-widest">
              &gt; SCHEDULED_TASKS
            </h2>
            <span className="text-xs bg-primary text-black px-2 py-0.5">
              {entries.filter(e => e.date === formattedDate && !e.isExtra).length}/{timeSlots.length}
            </span>
          </div>

          {timeSlots.map((slot) => (
            <LogCard 
              key={slot}
              timeSlot={slot}
              date={formattedDate}
              existingEntry={getEntryForSlot(formattedDate, slot)}
              onSave={addEntry}
            />
          ))}
        </div>

        {/* Extra Shifts */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-primary pb-1 mb-4 pt-8">
            <h2 className="font-display text-lg text-primary tracking-widest">
              &gt; UNSCHEDULED_OPS
            </h2>
          </div>

          {extraEntries.map((entry) => (
            <LogCard 
              key={entry.id}
              timeSlot={entry.timeSlot}
              date={formattedDate}
              existingEntry={entry}
              onSave={addEntry}
              isExtra={true}
            />
          ))}

          {!showExtraForm ? (
            <Button 
              variant="outline" 
              className="w-full border-2 border-dashed border-primary text-primary hover:bg-primary hover:text-black rounded-none py-6 uppercase tracking-widest"
              onClick={() => setShowExtraForm(true)}
            >
              [ + INITIATE_EXTRA_LOG ]
            </Button>
          ) : (
            <div className="border-t-2 border-primary pt-4">
              <div className="mb-2 flex justify-between items-center">
                 <span className="text-xs text-accent uppercase blinking">&gt; NEW_ENTRY_BUFFER</span>
                 <button onClick={() => setShowExtraForm(false)} className="text-xs hover:bg-primary hover:text-black px-2">[ ESC ]</button>
              </div>
              <LogCard 
                timeSlot="EXTRA"
                date={formattedDate}
                onSave={(data) => {
                  addEntry(data);
                  setShowExtraForm(false);
                }}
                isExtra={true}
              />
            </div>
          )}
        </div>

        {/* Footer Log Stream */}
        <section className="border-t-4 border-double border-primary mt-12 pt-4">
          <div className="mb-4 text-primary/70 text-xs uppercase">
            &gt; SYSTEM_LOG_STREAM // LAST_10_ENTRIES
          </div>
          
          <div className="font-mono text-xs space-y-1 bg-black p-2 border border-primary/30 h-40 overflow-y-auto custom-scrollbar">
            {entries.length === 0 ? (
              <div className="text-primary/50 italic">buffer_empty...</div>
            ) : (
              entries.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0)).slice(0, 10).map((entry) => (
                <div key={entry.id} className="flex gap-2 border-b border-primary/10 pb-1">
                  <span className="text-accent shrink-0">[{entry.timestamp ? format(entry.timestamp, "HH:mm") : "00:00"}]</span>
                  <span className="text-primary shrink-0 w-20">{entry.workerName.substring(0,8)}</span>
                  <span className="text-white/80 truncate">
                    {entry.timeSlot} :: {entry.shoveled ? "SHVL" : ""} {entry.salted ? "SALT" : ""}
                  </span>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
