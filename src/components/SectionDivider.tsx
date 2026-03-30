import { motion } from "framer-motion";

const SectionDivider = ({ variant = "default" }: { variant?: "default" | "glow" | "dots" }) => {
  if (variant === "dots") {
    return (
      <div className="flex justify-center items-center gap-3 py-10">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <motion.div
            key={i}
            className={`rounded-full ${
              i === 3 
                ? "w-3.5 h-3.5 bg-primary/50" 
                : Math.abs(i - 3) === 1 
                  ? "w-2.5 h-2.5 bg-primary/30" 
                  : Math.abs(i - 3) === 2
                    ? "w-2 h-2 bg-secondary/25"
                    : "w-1.5 h-1.5 bg-accent/20"
            }`}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, type: "spring", bounce: 0.6 }}
          />
        ))}
      </div>
    );
  }

  if (variant === "glow") {
    return (
      <div className="relative py-8">
        <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-12 bg-primary/8 blur-3xl rounded-full"
          animate={{ opacity: [0.2, 0.7, 0.2], scale: [0.8, 1.3, 0.8] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-8 bg-secondary/6 blur-2xl rounded-full"
          animate={{ opacity: [0.4, 0.8, 0.4], scale: [1.1, 0.8, 1.1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
      </div>
    );
  }

  return (
    <div className="py-8">
      <div className="max-w-xs mx-auto h-px bg-gradient-to-r from-transparent via-border/50 to-transparent" />
    </div>
  );
};

export default SectionDivider;
