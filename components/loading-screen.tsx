"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Leaf } from "lucide-react";

export function LoadingScreen() {
  return (
    <AnimatePresence>
      <motion.div
        key="loader"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 text-primary"
        >
          <Leaf className="h-10 w-10" />
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 font-heading text-lg font-semibold text-foreground"
        >
          Green Campus Initiative
        </motion.p>
      </motion.div>
    </AnimatePresence>
  );
}
