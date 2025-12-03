import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AlertTriangle, Info, Bell, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLogStore, TeamAlert } from "@/lib/store";
import { format } from "date-fns";

export function TeamAlerts() {
  const { alerts, addAlert } = useLogStore();
  const [newMessage, setNewMessage] = useState("");
  const [author, setAuthor] = useState("");
  const [isPosting, setIsPosting] = useState(false);

  const handlePost = () => {
    if (!newMessage.trim() || !author.trim()) return;

    addAlert({
      message: newMessage,
      author: author,
      type: "warning" // Defaulting to warning as most updates are about issues
    });

    setNewMessage("");
    setIsPosting(false);
  };

  return (
    <Card className="border-none shadow-none bg-transparent">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-semibold text-lg text-foreground flex items-center gap-2">
          <Bell className="w-5 h-5 text-accent" />
          Team Updates
        </h2>
        <Button 
          variant="outline" 
          size="sm" 
          className="h-8 text-xs"
          onClick={() => setIsPosting(!isPosting)}
        >
          {isPosting ? "Cancel" : "Post Update"}
        </Button>
      </div>

      {isPosting && (
        <div className="mb-6 p-4 rounded-lg bg-white dark:bg-slate-900 border border-border shadow-sm animate-in slide-in-from-top-2">
          <div className="space-y-3">
            <Input 
              placeholder="Your Name" 
              value={author} 
              onChange={(e) => setAuthor(e.target.value)}
              className="bg-slate-50 dark:bg-slate-800"
            />
            <Textarea 
              placeholder="What's happening? (e.g. 'Running late', 'Site A gate is stuck')"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              className="bg-slate-50 dark:bg-slate-800 resize-none"
              rows={3}
            />
            <Button onClick={handlePost} className="w-full" size="sm">
              <Send className="w-3 h-3 mr-2" /> Post to Team
            </Button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {alerts.slice(0, 3).map((alert) => (
          <div 
            key={alert.id} 
            className={cn(
              "p-3 rounded-lg border text-sm flex gap-3",
              alert.type === 'urgent' 
                ? "bg-red-50 border-red-200 text-red-900 dark:bg-red-900/20 dark:border-red-900/50 dark:text-red-200" 
                : alert.type === 'warning'
                  ? "bg-amber-50 border-amber-200 text-amber-900 dark:bg-amber-900/20 dark:border-amber-900/50 dark:text-amber-200"
                  : "bg-blue-50 border-blue-200 text-blue-900 dark:bg-blue-900/20 dark:border-blue-900/50 dark:text-blue-200"
            )}
          >
            <div className="mt-0.5">
              {alert.type === 'urgent' ? <AlertTriangle className="w-4 h-4" /> : <Info className="w-4 h-4" />}
            </div>
            <div className="flex-1">
              <div className="font-medium mb-0.5">{alert.message}</div>
              <div className="text-xs opacity-80 flex justify-between items-center">
                <span>— {alert.author}</span>
                <span>{format(alert.timestamp, "h:mm a")}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
