import { AlertTriangle, Bell, X } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function TeamAlerts() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: "auto" }}
        exit={{ opacity: 0, height: 0 }}
        className="mb-6"
      >
        <Alert variant="destructive" className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-900 text-red-800 dark:text-red-200 relative overflow-hidden">
          <div className="absolute top-2 right-2">
            <button onClick={() => setVisible(false)} className="p-1 hover:bg-red-100 dark:hover:bg-red-900/40 rounded-full transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle className="font-display font-bold flex items-center gap-2">
            Weather Alert: Freezing Rain
          </AlertTitle>
          <AlertDescription className="text-xs mt-1 opacity-90">
            Freezing rain expected starting at 4:00 PM. All walkways must be pre-salted by 3:30 PM.
            <div className="mt-2 flex gap-2">
              <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-200 border border-red-200 dark:border-red-800">
                High Priority
              </span>
            </div>
          </AlertDescription>
        </Alert>
      </motion.div>
    </AnimatePresence>
  );
}