import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useLogStore } from "@/lib/store";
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
      type: "warning" 
    });

    setNewMessage("");
    setIsPosting(false);
  };

  return (
    <div className="mb-8 border-2 border-accent bg-black">
      <div className="bg-accent text-black px-4 py-2 font-bold flex justify-between items-center uppercase tracking-widest">
        <span>// SYSTEM_MESSAGES</span>
        <button 
          onClick={() => setIsPosting(!isPosting)}
          className="hover:underline text-xs"
        >
          {isPosting ? "[CANCEL]" : "[POST_NEW]"}
        </button>
      </div>

      <div className="p-4 space-y-4 font-mono">
        {isPosting && (
          <div className="border border-accent/50 p-4 mb-4 bg-accent/5">
            <div className="space-y-4">
               <div className="flex gap-2 items-center">
                  <span className="text-accent">&gt;</span>
                  <Input 
                    placeholder="USER_ID" 
                    value={author} 
                    onChange={(e) => setAuthor(e.target.value)}
                    className="bg-black border-accent text-accent rounded-none h-8 w-1/2"
                  />
               </div>
               <div className="flex gap-2 items-start">
                  <span className="text-accent mt-2">&gt;</span>
                  <Textarea 
                    placeholder="ENTER MESSAGE..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="bg-black border-accent text-accent rounded-none resize-none min-h-[80px]"
                  />
               </div>
              <Button onClick={handlePost} className="w-full bg-accent text-black hover:bg-white hover:text-black rounded-none font-bold uppercase text-xs h-8">
                TRANSMIT
              </Button>
            </div>
          </div>
        )}

        <div className="space-y-2">
          {alerts.length === 0 && (
             <div className="text-accent/50 text-center py-4">NO_MESSAGES_RECEIVED</div>
          )}
          {alerts.slice(0, 5).map((alert) => (
            <div 
              key={alert.id} 
              className={cn(
                "border-b border-dashed border-accent/30 pb-2 last:border-0 last:pb-0",
                alert.type === 'urgent' ? "text-destructive animate-pulse" : "text-accent"
              )}
            >
              <div className="flex justify-between text-xs opacity-70 mb-1">
                <span>FROM: {alert.author.toUpperCase()}</span>
                <span>{format(alert.timestamp, "HH:mm:ss")}</span>
              </div>
              <div className="leading-tight">
                {alert.type === 'urgent' && <span className="font-bold mr-2">[URGENT]</span>}
                {alert.message.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
