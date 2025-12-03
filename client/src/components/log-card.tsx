import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Check, Snowflake, Droplets, Clock, AlertCircle, Camera, Upload, UserPlus, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLogStore } from "@/lib/store";

interface LogCardProps {
  timeSlot: "06:00 AM" | "12:00 PM" | "04:00 PM";
  date: string;
  existingEntry?: any;
  onSave: (data: any) => void;
  onVolunteer?: (name: string) => void;
}

export function LogCard({ timeSlot, date, existingEntry, onSave, onVolunteer }: LogCardProps) {
  const [shoveled, setShoveled] = useState(existingEntry?.shoveled || false);
  const [salted, setSalted] = useState(existingEntry?.salted || false);
  const [notes, setNotes] = useState(existingEntry?.notes || "");
  const [beforeImage, setBeforeImage] = useState<string | undefined>(existingEntry?.beforeImage);
  const [afterImage, setAfterImage] = useState<string | undefined>(existingEntry?.afterImage);
  const [isExpanded, setIsExpanded] = useState(!existingEntry?.completed);
  const [volunteerName, setVolunteerName] = useState("");
  
  const beforeInputRef = useRef<HTMLInputElement>(null);
  const afterInputRef = useRef<HTMLInputElement>(null);

  const isComplete = existingEntry?.completed;
  const hasVolunteer = !!existingEntry?.volunteer;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, type: "before" | "after") => {
    const file = e.target.files?.[0];
    if (file) {
      // In a real app, this would upload to S3/Blob storage
      // For mockup, we create a local object URL
      const url = URL.createObjectURL(file);
      if (type === "before") setBeforeImage(url);
      else setAfterImage(url);
    }
  };

  const handleSave = () => {
    onSave({
      timeSlot,
      date,
      shoveled,
      salted,
      notes,
      beforeImage,
      afterImage,
      volunteer: existingEntry?.volunteer,
      completed: true
    });
    setIsExpanded(false);
  };

  const handleVolunteer = () => {
    if (volunteerName.trim() && onVolunteer) {
      onVolunteer(volunteerName);
      setVolunteerName("");
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="min-w-[300px] w-full max-w-md snap-center"
    >
      <Card className={cn(
        "overflow-hidden border-l-4 transition-all duration-300 h-full flex flex-col",
        isComplete 
          ? "border-l-green-500 bg-white/50 dark:bg-slate-900/50" 
          : "border-l-accent shadow-lg bg-white dark:bg-slate-900"
      )}>
        <CardHeader className="pb-3 border-b border-border/40 bg-slate-50/50 dark:bg-slate-900/50">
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
          
          {/* Volunteer Section in Header */}
          <div className="mt-3 pt-3 border-t border-dashed border-border/60">
            {hasVolunteer ? (
              <div className="flex items-center text-sm text-muted-foreground">
                <User className="w-4 h-4 mr-2 text-primary" />
                Assigned to: <span className="font-medium text-foreground ml-1">{existingEntry.volunteer}</span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Input 
                  placeholder="Your name..." 
                  className="h-8 text-xs" 
                  value={volunteerName}
                  onChange={(e) => setVolunteerName(e.target.value)}
                />
                <Button size="sm" variant="outline" className="h-8 text-xs whitespace-nowrap" onClick={handleVolunteer}>
                  <UserPlus className="w-3 h-3 mr-1" /> Volunteer
                </Button>
              </div>
            )}
          </div>
        </CardHeader>

        <CardContent className="pt-4 flex-1 flex flex-col">
          {isComplete && !isExpanded ? (
            <div className="space-y-4 flex-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">Before</div>
                  <div className="aspect-video rounded-md bg-slate-100 dark:bg-slate-800 overflow-hidden border">
                    {beforeImage ? (
                      <img src={beforeImage} alt="Before" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground/30">
                        <Camera className="w-6 h-6" />
                      </div>
                    )}
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">After</div>
                  <div className="aspect-video rounded-md bg-slate-100 dark:bg-slate-800 overflow-hidden border">
                    {afterImage ? (
                      <img src={afterImage} alt="After" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground/30">
                        <Camera className="w-6 h-6" />
                      </div>
                    )}
                  </div>
                </div>
              </div>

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
              </div>
              
              <div className="mt-auto">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="w-full mt-2 text-xs uppercase tracking-wider"
                  onClick={() => setIsExpanded(true)}
                >
                  Edit Entry
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Photo Upload Section */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs mb-1.5 block">Before Photo</Label>
                  <div 
                    className="aspect-video rounded-lg border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 transition-colors flex flex-col items-center justify-center cursor-pointer bg-slate-50 dark:bg-slate-900/50"
                    onClick={() => beforeInputRef.current?.click()}
                  >
                    {beforeImage ? (
                      <img src={beforeImage} alt="Before" className="w-full h-full object-cover rounded-md" />
                    ) : (
                      <>
                        <Camera className="w-5 h-5 text-muted-foreground mb-1" />
                        <span className="text-[10px] text-muted-foreground">Upload</span>
                      </>
                    )}
                  </div>
                  <input type="file" ref={beforeInputRef} className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, "before")} />
                </div>
                
                <div>
                  <Label className="text-xs mb-1.5 block">After Photo</Label>
                  <div 
                    className="aspect-video rounded-lg border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 transition-colors flex flex-col items-center justify-center cursor-pointer bg-slate-50 dark:bg-slate-900/50"
                    onClick={() => afterInputRef.current?.click()}
                  >
                    {afterImage ? (
                      <img src={afterImage} alt="After" className="w-full h-full object-cover rounded-md" />
                    ) : (
                      <>
                        <Camera className="w-5 h-5 text-muted-foreground mb-1" />
                        <span className="text-[10px] text-muted-foreground">Upload</span>
                      </>
                    )}
                  </div>
                  <input type="file" ref={afterInputRef} className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, "after")} />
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
                    </div>
                  </div>
                  <Switch 
                    id={`salt-${timeSlot}`} 
                    checked={salted}
                    onCheckedChange={setSalted}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`notes-${timeSlot}`} className="text-sm text-muted-foreground">Notes</Label>
                  <Textarea 
                    id={`notes-${timeSlot}`}
                    placeholder="Any issues found?"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="bg-white dark:bg-slate-950 resize-none"
                    rows={2}
                  />
                </div>
              </div>

              <Button onClick={handleSave} className="w-full font-display tracking-wide uppercase" size="lg">
                {existingEntry?.completed ? "Update Log" : "Submit Log"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
