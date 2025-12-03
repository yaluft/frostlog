import { useState } from "react";
import { Drawer } from "vaul";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Hand, UserPlus, Calendar, Clock } from "lucide-react";
import { useLogStore } from "@/lib/store";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

export function VolunteerDrawer() {
  const { entries, requestVolunteer, getEntryForSlot } = useLogStore();
  const [name, setName] = useState("");
  const [open, setOpen] = useState(false);
  
  // Mock data for available slots
  const today = format(new Date(), "yyyy-MM-dd");
  const slots = ["06:00 AM", "12:00 PM", "04:00 PM"] as const;
  
  const availableSlots = slots.filter(slot => {
    const entry = getEntryForSlot(today, slot);
    // Available if no entry exists OR entry exists but no volunteer assigned/pending
    return !entry || entry.volunteerStatus === 'none' || !entry.volunteerStatus;
  });

  const handleVolunteer = (slot: string) => {
    if (!name.trim()) return;
    requestVolunteer(today, slot, name);
    setName("");
    // Don't close immediately so they can see it update
  };

  return (
    <Drawer.Root open={open} onOpenChange={setOpen}>
      <Drawer.Trigger asChild>
        <Button 
          className="fixed bottom-6 right-6 h-14 px-6 rounded-full shadow-xl z-50 font-display tracking-wide bg-primary text-primary-foreground hover:scale-105 transition-transform"
        >
          <Hand className="w-5 h-5 mr-2" />
          Volunteer
        </Button>
      </Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50" />
        <Drawer.Content className="bg-white dark:bg-slate-900 flex flex-col rounded-t-[20px] h-[85vh] mt-24 fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 dark:border-slate-800 outline-none">
          <div className="p-4 bg-white dark:bg-slate-900 rounded-t-[20px] flex-1">
            <div className="mx-auto w-12 h-1.5 flex-shrink-0 rounded-full bg-slate-200 dark:bg-slate-800 mb-8" />
            
            <div className="max-w-md mx-auto">
              <Drawer.Title className="font-display font-bold text-2xl mb-2">Volunteer for Shifts</Drawer.Title>
              <Drawer.Description className="text-muted-foreground mb-6">
                Select a shift to help with snow maintenance. Your request will be pending approval.
              </Drawer.Description>

              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="volunteer-name">Your Name</Label>
                  <Input 
                    id="volunteer-name" 
                    placeholder="Enter your full name" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-slate-50 dark:bg-slate-950"
                  />
                </div>

                <div className="space-y-3">
                  <Label>Available Shifts for Today ({format(new Date(), "MMM d")})</Label>
                  {availableSlots.length === 0 ? (
                    <div className="p-8 text-center border-2 border-dashed rounded-xl text-muted-foreground">
                      No open shifts available for today! 🎉
                    </div>
                  ) : (
                    <div className="grid gap-3">
                      {availableSlots.map(slot => (
                        <div key={slot} className="flex items-center justify-between p-4 rounded-xl border bg-slate-50/50 dark:bg-slate-900/50 hover:border-primary/50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="p-2.5 bg-white dark:bg-slate-800 rounded-lg border shadow-sm">
                              <Clock className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <div className="font-bold text-lg">{slot}</div>
                              <div className="text-xs text-muted-foreground">Site A • Maintenance</div>
                            </div>
                          </div>
                          <Button 
                            onClick={() => handleVolunteer(slot)}
                            disabled={!name.trim()}
                            size="sm"
                            className={cn(
                              "transition-all",
                              !name.trim() && "opacity-50"
                            )}
                          >
                            <UserPlus className="w-4 h-4 mr-2" />
                            Sign Up
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-8 pt-6 border-t">
                  <Label className="mb-4 block">Your Pending Requests</Label>
                  {entries.filter(e => e.date === today && e.volunteerStatus === 'pending').length === 0 ? (
                    <div className="text-sm text-muted-foreground italic">No pending requests.</div>
                  ) : (
                    <div className="space-y-2">
                      {entries.filter(e => e.date === today && e.volunteerStatus === 'pending').map(entry => (
                        <div key={entry.id} className="flex items-center justify-between p-3 rounded-lg bg-orange-50 dark:bg-orange-900/10 border border-orange-100 dark:border-orange-900/20 text-sm">
                           <div className="flex items-center gap-2">
                             <span className="font-medium text-orange-800 dark:text-orange-200">{entry.timeSlot}</span>
                             <span className="text-muted-foreground">- {entry.volunteerName}</span>
                           </div>
                           <span className="text-xs font-medium bg-orange-100 text-orange-700 px-2 py-1 rounded-full">Pending Approval</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}