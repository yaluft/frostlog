import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Check, Snowflake, Droplets, Clock, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface LogCardProps {
  timeSlot: "06:00 AM" | "12:00 PM" | "04:00 PM";
  date: string;
  existingEntry?: any;
  onSave: (data: any) => void;
}

export function LogCard({ timeSlot, date, existingEntry, onSave }: LogCardProps) {
  const [shoveled, setShoveled] = useState(existingEntry?.shoveled || false);
  const [salted, setSalted] = useState(existingEntry?.salted || false);
  const [notes, setNotes] = useState(existingEntry?.notes || "");
  const [isExpanded, setIsExpanded] = useState(!existingEntry);

  const isComplete = !!existingEntry;

  const handleSave = () => {
    onSave({
      timeSlot,
      date,
      shoveled,
      salted,
      notes,
      completed: true
    });
    setIsExpanded(false);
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
          : "border-l-accent shadow-lg bg-white dark:bg-slate-900"
      )}>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className={cn("w-5 h-5", isComplete ? "text-green-600" : "text-accent")} />
              <CardTitle className="text-xl font-display tracking-wide">
                {timeSlot}
              </CardTitle>
            </div>
            {isComplete ? (
              <span className="flex items-center text-xs font-medium text-green-600 bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded-full">
                <Check className="w-3 h-3 mr-1" /> Logged
              </span>
            ) : (
              <span className="flex items-center text-xs font-medium text-accent bg-orange-50 dark:bg-orange-900/20 px-2 py-1 rounded-full animate-pulse">
                <AlertCircle className="w-3 h-3 mr-1" /> Pending
              </span>
            )}
          </div>
        </CardHeader>

        <CardContent>
          {isComplete && !isExpanded ? (
            <div className="space-y-2">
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
