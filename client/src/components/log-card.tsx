import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Check, Snowflake, Droplets, Clock, AlertCircle, Camera, User, CalendarClock, ShieldCheck, UserPlus } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { useLogStore } from "@/lib/store";

interface LogCardProps {
  timeSlot: "06:00 AM" | "12:00 PM" | "04:00 PM";
  date: string;
  existingEntry?: any;
  onSave: (data: any) => void;
}

export function LogCard({ timeSlot, date, existingEntry, onSave }: LogCardProps) {
  const { acceptVolunteer } = useLogStore();
  const [shoveled, setShoveled] = useState(existingEntry?.shoveled || false);
  const [salted, setSalted] = useState(existingEntry?.salted || false);
  const [notes, setNotes] = useState(existingEntry?.notes || "");
  const [beforeImage, setBeforeImage] = useState<string | undefined>(existingEntry?.beforeImage);
  const [afterImage, setAfterImage] = useState<string | undefined>(existingEntry?.afterImage);
  const [isExpanded, setIsExpanded] = useState(!existingEntry?.completed);
  
  // Metadata simulation state
  const [detectedTime, setDetectedTime] = useState<Date | null>(
    existingEntry?.imageTimestamp ? new Date(existingEntry.imageTimestamp) : null
  );
  const [useMetadataTime, setUseMetadataTime] = useState(existingEntry?.isMetadataTime || false);
  const [simulatingMetadata, setSimulatingMetadata] = useState(false);
  
  const beforeInputRef = useRef<HTMLInputElement>(null);
  const afterInputRef = useRef<HTMLInputElement>(null);

  const isComplete = existingEntry?.completed;
  const volunteerStatus = existingEntry?.volunteerStatus || 'none';
  const volunteerName = existingEntry?.volunteerName;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, type: "before" | "after") => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      if (type === "before") setBeforeImage(url);
      else setAfterImage(url);

      // Simulate reading EXIF data
      if (type === "after") {
        setSimulatingMetadata(true);
        setTimeout(() => {
          // Mock a time that is slightly different from now to show functionality
          const mockTime = new Date();
          mockTime.setMinutes(mockTime.getMinutes() - 15); 
          setDetectedTime(mockTime);
          setSimulatingMetadata(false);
          setUseMetadataTime(true); // Default to using it
        }, 1500);
      }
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
      completed: true,
      // Save time data
      imageTimestamp: useMetadataTime && detectedTime ? detectedTime.getTime() : undefined,
      submissionTimestamp: Date.now(),
      isMetadataTime: useMetadataTime
    });
    setIsExpanded(false);
  };

  const handleAcceptVolunteer = (e: React.MouseEvent) => {
    e.stopPropagation();
    acceptVolunteer(date, timeSlot);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="min-w-[320px] w-full max-w-md snap-center"
    >
      <Card className={cn(
        "overflow-hidden border-l-4 transition-all duration-300 h-full flex flex-col relative",
        isComplete 
          ? "border-l-green-500 bg-white/50 dark:bg-slate-900/50" 
          : volunteerStatus === 'assigned' 
            ? "border-l-blue-500 bg-white dark:bg-slate-900"
            : "border-l-accent shadow-lg bg-white dark:bg-slate-900"
      )}>
        <CardHeader className="pb-3 border-b border-border/40 bg-slate-50/50 dark:bg-slate-900/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className={cn("w-5 h-5", isComplete ? "text-green-600" : "text-foreground")} />
              <CardTitle className="text-xl font-display tracking-wide">
                {timeSlot}
              </CardTitle>
            </div>
            {isComplete ? (
              <span className="flex items-center text-xs font-medium text-green-600 bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded-full">
                <Check className="w-3 h-3 mr-1" /> Logged
              </span>
            ) : volunteerStatus === 'assigned' ? (
              <span className="flex items-center text-xs font-medium text-blue-600 bg-blue-100 dark:bg-blue-900/30 px-2 py-1 rounded-full">
                <User className="w-3 h-3 mr-1" /> Assigned
              </span>
            ) : (
              <span className="flex items-center text-xs font-medium text-accent bg-orange-50 dark:bg-orange-900/20 px-2 py-1 rounded-full animate-pulse">
                <AlertCircle className="w-3 h-3 mr-1" /> Open
              </span>
            )}
          </div>
          
          {/* Volunteer Status Banner */}
          {volunteerStatus !== 'none' && !isComplete && (
            <div className={cn(
              "mt-3 pt-3 border-t border-dashed border-border/60 flex items-center justify-between text-sm",
              volunteerStatus === 'pending' ? "text-orange-600" : "text-blue-600"
            )}>
              <div className="flex items-center">
                <User className="w-4 h-4 mr-2" />
                <span className="font-medium">{volunteerName}</span>
                <span className="text-muted-foreground ml-1 text-xs font-normal">
                  ({volunteerStatus === 'pending' ? 'Pending Approval' : 'Assigned'})
                </span>
              </div>
              
              {volunteerStatus === 'pending' && (
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="h-7 text-xs bg-white hover:bg-green-50 hover:text-green-600 hover:border-green-200"
                  onClick={handleAcceptVolunteer}
                >
                  <ShieldCheck className="w-3 h-3 mr-1" />
                  Accept
                </Button>
              )}
            </div>
          )}
        </CardHeader>

        <CardContent className="pt-4 flex-1 flex flex-col">
          {/* If assigned to someone else (not "Me"), maybe show read-only? 
              For mockup, we assume we are the manager/user so we can see/edit everything 
          */}
          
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
                
                {/* Time info */}
                <div className="text-xs text-muted-foreground pt-2 border-t border-border/50 flex items-center gap-1.5">
                  <CalendarClock className="w-3 h-3" />
                  {existingEntry?.isMetadataTime ? (
                    <span>
                      Verified time from photo: <span className="font-mono text-foreground">{existingEntry.imageTimestamp ? format(existingEntry.imageTimestamp, "HH:mm") : "N/A"}</span>
                    </span>
                  ) : (
                    <span>
                      Submitted at: <span className="font-mono text-foreground">{existingEntry.timestamp ? format(existingEntry.timestamp, "HH:mm") : "N/A"}</span>
                    </span>
                  )}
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
            <div className="space-y-6 relative">
              {/* Only allow editing if no volunteer or if assigned (assuming I am the volunteer or manager) */}
              {/* For mockup: always allow editing but show warning if pending */}
              
              {volunteerStatus === 'pending' && (
                <div className="absolute inset-0 bg-white/80 dark:bg-slate-900/80 z-10 flex items-center justify-center backdrop-blur-[1px] rounded-lg">
                  <div className="text-center p-4">
                    <UserPlus className="w-8 h-8 mx-auto text-orange-500 mb-2" />
                    <p className="font-medium text-sm">Volunteer Pending</p>
                    <p className="text-xs text-muted-foreground mt-1">Waiting for approval before work can start.</p>
                  </div>
                </div>
              )}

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

              {/* Metadata Extraction UI */}
              {simulatingMetadata && (
                <div className="text-xs text-muted-foreground animate-pulse flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                  Extracting timestamp from photo metadata...
                </div>
              )}
              
              {!simulatingMetadata && detectedTime && (
                <div className="flex items-start space-x-2 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-md border border-blue-100 dark:border-blue-900/50">
                  <Checkbox 
                    id="use-metadata" 
                    checked={useMetadataTime}
                    onCheckedChange={(c) => setUseMetadataTime(!!c)}
                  />
                  <div className="grid gap-1.5 leading-none">
                    <Label
                      htmlFor="use-metadata"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      Use photo timestamp?
                    </Label>
                    <p className="text-xs text-muted-foreground">
                      Photo taken at {format(detectedTime, "hh:mm a")} (adjusted from metadata)
                    </p>
                  </div>
                </div>
              )}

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
