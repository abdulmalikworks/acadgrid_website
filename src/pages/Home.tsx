import { motion } from "motion/react";
import Hero, { AnimatedWord } from "@/src/components/Hero";

import { Building2, Users, GraduationCap, Share2 } from "lucide-react";

export default function Home() {
  return (
    <>
      <Hero
        title={
          <>
            Transforming Education Through <AnimatedWord words={["DATA", "INTELLIGENCE", "WORKFLOWS"]} /> and Innovation
          </>
        }
        subtitle="ACADGRID is an enterprise-grade education workflow platform that unifies student data, academic operations, and institutional intelligence."
        leftActions={
          <>
            <button className="px-8 py-4 bg-white text-slate-950 font-bold rounded-lg hover:bg-gray-100 transition-all cursor-pointer">
              Get Started
            </button>
            <button className="px-8 py-4 border border-slate-700 font-bold rounded-lg hover:bg-slate-800 transition-all cursor-pointer">
              Request Demo
            </button>
          </>
        }
        rightElement={
          <div className=" w-full  aspect-square">
            <img 
              src="/assets/workflow.svg" 
              alt="ACADGRID Workflow" 
              className="w-full h-full object-contain rounded-[2.5rem] shadow-2x1"
            />
          </div>
        }
      />
      
      {/* Unified Data/Smart Workflows/Strategic Insights */}
      <section className="py-20 container max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">The Future of Institutional Control</h2>
          <p className="text-gray-400">Precision tools for the modern educational enterprise.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Unified Data", desc: "Break down silos with a central source of truth for all institutional data points." },
            { title: "Smart Workflows", desc: "Automate complex academic operations with intelligent, rule-based processing." },
            { title: "Strategic Insights", desc: "Leverage advanced analytics to drive better outcomes for students and staff." }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl bg-card/40 border border-border hover:border-accent-blue/50 transition-colors group"
            >
              <div className="w-12 h-12 bg-accent-blue/10 rounded-2xl flex items-center justify-center mb-6 text-accent-blue group-hover:scale-110 transition-transform">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 border-y border-border bg-card/20 overflow-hidden">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <span className="text-[10px] uppercase tracking-[0.3em] text-accent-blue font-bold">Trusted by Industry Leaders</span>
          </div>
          <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
            {['GlobalEdu', 'TechSchool', 'AcademicPro', 'EduVision', 'DataFlow'].map(partner => (
              <div key={partner} className="text-2xl font-bold tracking-tighter hover:text-white transition-colors">{partner}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Visualization */}
      <section className="py-32 container max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-accent-blue font-semibold uppercase tracking-widest text-sm">Automation</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 leading-tight">Intelligent Workflows That Scale</h2>
            <p className="text-gray-400 text-lg mb-8">
              ACADGRID orchestrates complex academic tasks into seamless automated flows. From enrollment validation to course allocation, everything moves with precision.
            </p>
            <div className="space-y-4">
              {[
                "Zero manual data entry",
                "Rule-based decision engine",
                "Real-time audit trails",
                "Instant cross-platform sync"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-accent-blue/20 flex items-center justify-center text-accent-blue text-xs">✓</div>
                  <span className="text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
             <WorkflowAnimation />
          </div>
        </div>
      </section>
    </>
  );
}



function WorkflowAnimation() {
  return (
    <div className="relative h-[400px] w-full bg-card/10 rounded-[3rem] border border-border/50 overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 flex flex-col justify-around p-12">
        {[0, 1, 2].map((i) => (
          <div key={i} className="relative h-1 w-full bg-border/20 overflow-hidden rounded-full font-sans">
            <motion.div
              animate={{ x: ["-100%", "100%"] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.8,
                ease: "linear",
              }}
              className="absolute inset-0 bg-accent-blue/40 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
            />
          </div>
        ))}
      </div>
      
      <div className="relative z-10 flex gap-12">
        {[
          { icon: "📁", label: "Data" },
          { icon: "⚙️", label: "Process" },
          { icon: "📊", label: "Result" }
        ].map((node, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeInOut"
            }}
            className="flex flex-col items-center gap-3 p-6 bg-background border border-border rounded-2xl shadow-2xl relative"
          >
            <div className="text-3xl">{node.icon}</div>
            <div className="text-xs font-bold uppercase tracking-widest text-gray-500">{node.label}</div>
            
            {i < 2 && (
              <div className="absolute -right-8 top-1/2 -translate-y-1/2 text-accent-blue text-2xl animate-pulse">→</div>
            )}
          </motion.div>
        ))}
      </div>
      
       <motion.div 
          animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute inset-0 bg-accent-blue/10 rounded-full blur-[100px]"
       />
    </div>
  );
}
