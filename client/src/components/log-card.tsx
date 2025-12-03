import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Check, Snowflake, Droplets, Clock, AlertCircle, User } from "lucide-react";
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
  const [isExpanded, setIsExpanded] = useState(!existingEntry || isExtra); // Expand by default if it's a new extra shift

  const isComplete = !!existingEntry;

  const handleSave = () => {
    if (!workerName.trim()) {
      alert("Please enter a worker name");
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
      // Reset for next extra entry if needed, or close
      setShoveled(false);
      setSalted(false);
      setWorkerName("");
      setNotes("");
      setIsExpanded(false); 
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className={cn(
        "overflow-hidden border-l-4 transition-all duration-300",
        isComplete 
          ? "border-l-green-500 bg-white/50 dark:bg-slate-900/50" 
          : isExtra 
            ? "border-l-purple-500 shadow-lg bg-white dark:bg-slate-900"
            : "border-l-accent shadow-lg bg-white dark:bg-slate-900"
      )}>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className={cn("w-5 h-5", isComplete ? "text-green-600" : isExtra ? "text-purple-500" : "text-accent")} />
              <CardTitle className="text-xl font-display tracking-wide">
                {isExtra ? (isComplete ? existingEntry.timeSlot : "Extra Shift") : timeSlot}
              </CardTitle>
            </div>
            {isComplete ? (
              <span className="flex items-center text-xs font-medium text-green-600 bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded-full">
                <Check className="w-3 h-3 mr-1" /> Logged
              </span>
            ) : (
              <span className={cn(
                "flex items-center text-xs font-medium px-2 py-1 rounded-full animate-pulse",
                isExtra 
                  ? "text-purple-600 bg-purple-100 dark:bg-purple-900/30"
                  : "text-accent bg-orange-50 dark:bg-orange-900/20"
              )}>
                <AlertCircle className="w-3 h-3 mr-1" /> {isExtra ? "Unscheduled" : "Pending"}
              </span>
            )}
          </div>
        </CardHeader>

        <CardContent>
          {isComplete && !isExpanded ? (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Worker:</span>
                <span className="font-medium text-foreground">{workerName}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shoveled:</span>
                <span className={shoveled ? "font-bold text-primary" : "text-muted-foreground"}>
                  {shoveled ? "Yes" : "No"}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Salted:</span>
                <span className={salted ? "font-bold text-primary" : "text-muted-foreground"}>
                  {salted ? "Yes" : "No"}
                </span>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                className="w-full mt-2 text-xs uppercase tracking-wider"
                onClick={() => setIsExpanded(true)}
              >
                Edit Entry
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {isExtra && (
                <div className="space-y-2">
                  <Label htmlFor="custom-time" className="text-sm font-medium">Time of Visit</Label>
                  <Input
                    id="custom-time"
                    type="time"
                    value={customTime}
                    onChange={(e) => setCustomTime(e.target.value)}
                    className="bg-slate-50 dark:bg-slate-800/50"
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor={`worker-${timeSlot}`} className="text-sm font-medium">Worker Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    id={`worker-${timeSlot}`}
                    placeholder="Enter your name"
                    value={workerName}
                    onChange={(e) => setWorkerName(e.target.value)}
                    className="pl-9 bg-slate-50 dark:bg-slate-800/50"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-border/50">
                  <div className="flex items-center gap-3">
                    <div className={cn("p-2 rounded-md", shoveled ? "bg-primary text-white" : "bg-muted text-muted-foreground")}>
                      <Snowflake className="w-5 h-5" />
                    </div>
                    <div>
                      <Label htmlFor={`shovel-${timeSlot}`} className="text-base font-medium cursor-pointer">Shoveling</Label>
                      <p className="text-xs text-muted-foreground">Was snow cleared?</p>
                    </div>
                  </div>
                  <Switch 
                    id={`shovel-${timeSlot}`} 
                    checked={shoveled}
                    onCheckedChange={setShoveled}
                  />
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-border/50">
                  <div className="flex items-center gap-3">
                    <div className={cn("p-2 rounded-md", salted ? "bg-primary text-white" : "bg-muted text-muted-foreground")}>
                      <Droplets className="w-5 h-5" />
                    </div>
                    <div>
                      <Label htmlFor={`salt-${timeSlot}`} className="text-base font-medium cursor-pointer">Salting</Label>
                      <p className="text-xs text-muted-foreground">Was salt applied?</p>
                    </div>
                  </div>
                  <Switch 
                    id={`salt-${timeSlot}`} 
                    checked={salted}
                    onCheckedChange={setSalted}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`notes-${timeSlot}`} className="text-sm text-muted-foreground">Notes (Optional)</Label>
                  <Textarea 
                    id={`notes-${timeSlot}`}
                    placeholder="e.g. Only walkway needed attention..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="bg-white dark:bg-slate-950 resize-none"
                    rows={2}
                  />
                </div>
              </div>

              <Button onClick={handleSave} className="w-full font-display tracking-wide uppercase" size="lg">
                {existingEntry ? "Update Log" : "Submit Log"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
