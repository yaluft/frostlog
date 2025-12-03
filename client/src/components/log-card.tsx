import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

interface LogCardProps {
  timeSlot: string;
  date: string;
  existingEntry?: any;
  onSave: (data: any) => void;
  isExtra?: boolean;
}

export function LogCard({ timeSlot, date, existingEntry, onSave, isExtra = false }: LogCardProps) {
  const [shoveled, setShoveled] = useState(existingEntry?.shoveled || false);
  const [salted, setSalted] = useState(existingEntry?.salted || false);
  const [workerName, setWorkerName] = useState(existingEntry?.workerName || "");
  const [notes, setNotes] = useState(existingEntry?.notes || "");
  const [customTime, setCustomTime] = useState(isExtra ? format(new Date(), "hh:mm a") : "");
  const [isExpanded, setIsExpanded] = useState(!existingEntry || isExtra);

  const isComplete = !!existingEntry;

  const handleSave = () => {
    if (!workerName.trim()) {
      alert("ERR: WORKER_NAME_REQUIRED");
      return;
    }

    onSave({
      timeSlot: isExtra ? customTime || timeSlot : timeSlot,
      date,
      shoveled,
      salted,
      workerName,
      notes,
      completed: true,
      isExtra
    });
    
    if (!isExtra) {
      setIsExpanded(false);
    } else {
      setShoveled(false);
      setSalted(false);
      setWorkerName("");
      setNotes("");
      setIsExpanded(false); 
    }
  };

  return (
    <div className={cn(
      "mb-6 border-2 border-primary font-mono relative transition-all",
      isComplete ? "opacity-75 hover:opacity-100" : "animate-pulse-border"
    )}>
      {/* ASCII-style Header */}
      <div className={cn(
        "px-4 py-2 border-b-2 border-primary flex justify-between items-center",
        isComplete ? "bg-secondary text-secondary-foreground" : "bg-primary text-primary-foreground"
      )}>
        <div className="font-bold uppercase tracking-widest">
          [{isExtra ? (isComplete ? existingEntry.timeSlot : "EXTRA") : timeSlot}]
        </div>
        <div className="text-xs">
          {isComplete ? "[LOGGED]" : "[PENDING]"}
        </div>
      </div>

      <div className="p-4 bg-background">
        {isComplete && !isExpanded ? (
          <div className="space-y-2 text-sm">
            <div className="grid grid-cols-2 gap-4">
              <div><span className="text-muted-foreground">OP:</span> {workerName}</div>
              <div><span className="text-muted-foreground">STS:</span> {shoveled && salted ? "FULL_SVC" : shoveled ? "SHVL_ONLY" : salted ? "SALT_ONLY" : "NO_OP"}</div>
            </div>
            <div className="border-t border-dashed border-primary/50 my-2 pt-2">
               <div className="flex gap-4">
                  <span>[ {shoveled ? "X" : " "} ] SHOVEL</span>
                  <span>[ {salted ? "X" : " "} ] SALT</span>
               </div>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full mt-2 border-primary text-primary hover:bg-primary hover:text-black rounded-none h-8 text-xs uppercase"
              onClick={() => setIsExpanded(true)}
            >
              &gt; EDIT_ENTRY_
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            {isExtra && (
              <div className="space-y-1">
                <Label htmlFor="custom-time" className="uppercase text-xs">Time_Stamp</Label>
                <Input
                  id="custom-time"
                  type="time"
                  value={customTime}
                  onChange={(e) => setCustomTime(e.target.value)}
                  className="bg-black border-primary text-primary rounded-none focus:ring-0 focus:border-accent"
                />
              </div>
            )}

            <div className="space-y-1">
              <Label htmlFor={`worker-${timeSlot}`} className="uppercase text-xs">Operator_ID</Label>
              <Input
                id={`worker-${timeSlot}`}
                placeholder="ENTER_NAME"
                value={workerName}
                onChange={(e) => setWorkerName(e.target.value)}
                className="bg-black border-primary text-primary rounded-none focus:ring-0 focus:border-accent"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div 
                className={cn(
                  "border border-primary p-3 cursor-pointer hover:bg-primary/10 transition-colors flex items-center justify-between group",
                  shoveled && "bg-primary/20"
                )}
                onClick={() => setShoveled(!shoveled)}
              >
                <span className="uppercase text-sm">&gt; SHOVEL</span>
                <div className="w-4 h-4 border border-primary flex items-center justify-center">
                  {shoveled && <div className="w-2 h-2 bg-primary" />}
                </div>
              </div>

              <div 
                className={cn(
                  "border border-primary p-3 cursor-pointer hover:bg-primary/10 transition-colors flex items-center justify-between group",
                  salted && "bg-primary/20"
                )}
                onClick={() => setSalted(!salted)}
              >
                <span className="uppercase text-sm">&gt; SALT</span>
                <div className="w-4 h-4 border border-primary flex items-center justify-center">
                  {salted && <div className="w-2 h-2 bg-primary" />}
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <Label htmlFor={`notes-${timeSlot}`} className="uppercase text-xs">Log_Notes</Label>
              <Textarea 
                id={`notes-${timeSlot}`}
                placeholder="..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="bg-black border-primary text-primary rounded-none focus:ring-0 focus:border-accent resize-none min-h-[60px]"
                rows={2}
              />
            </div>

            <Button 
              onClick={handleSave} 
              className="w-full bg-primary text-black hover:bg-accent hover:text-black rounded-none font-bold tracking-widest border-2 border-transparent hover:border-primary uppercase"
              size="lg"
            >
              {existingEntry ? "UPDATE_RECORD" : "COMMIT_LOG"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
