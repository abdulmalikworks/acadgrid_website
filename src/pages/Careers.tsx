import Hero from "@/src/components/Hero";
import { motion } from "motion/react";

export default function Careers() {
  return (
    <div className="pb-32 ">
      <Hero
        title="Join Us in Building the Future"
        subtitle="We're looking for passionate individuals who want to bridge the gap between education and technology. Join the ACADGRID team."
        rightElement={
          <div className="relative w-full max-w-sm aspect-square bg-card/50 backdrop-blur-sm border border-border rounded-3xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 p-6 flex flex-col justify-center gap-4">
              {[0, 1, 2].map(i => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.3 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-10 h-10 rounded-full bg-accent-blue/20" />
                  <div className="flex-grow space-y-2">
                    <div className="h-2 w-2/3 bg-border rounded-full" />
                    <div className="h-2 w-1/3 bg-border/50 rounded-full" />
                  </div>
                </motion.div>
              ))}
            </div>
            <motion.div 
              animate={{ opacity: [0.1, 0.3, 0.1] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute inset-0 bg-accent-blue/5" 
            />
          </div>
        }
      />

      <section className="container max-w-7xl mx-auto px-6 py-20">
        <div className="text-center bg-card/20 border border-border p-20 rounded-[3rem] backdrop-blur-sm">
          <div className="w-20 h-20 bg-accent-blue/10 rounded-full flex items-center justify-center mx-auto mb-6 text-accent-blue">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M2 12h20"/><path d="M12 2l10 10-10 10L2 12z" opacity="0.3"/></svg>
          </div>
          <h2 className="text-3xl font-bold mb-4">No current openings</h2>
          <p className="text-gray-400 max-w-md mx-auto">
            We're not actively hiring at the moment, but we're always looking for exceptional talent. Feel free to reach out for future opportunities.
          </p>
          <button className="mt-8 px-6 py-3 border border-border rounded-xl hover:bg-white hover:text-slate-950 transition-all font-bold">
            Drop your Resume
          </button>
        </div>
      </section>
    </div>
  );
}
