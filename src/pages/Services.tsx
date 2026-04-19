import Hero from "@/src/components/Hero";
import { motion } from "motion/react";

export default function Services() {
  return (
    <div className="pb-32">
      <Hero
        title="Empowering Institutions with Intelligent Solutions"
        subtitle="Explore our suite of enterprise tools designed to streamline every aspect of the academic lifecycle, from enrollment to graduation."
        rightElement={
          <div className="relative w-full max-w-lg aspect-square">
            <img 
              src="/assets/service.svg" 
              alt="Services" 
              className="w-full h-full object-contain rounded-[2.5rem] shadow-2xl"
            />
          </div>
        }
      />

      <section className="container max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {[
            { 
              title: "Institutional Intelligence", 
              desc: "Predictive modeling and trend analysis to help leadership make proactive decisions.",
              items: ["Attrition Risk Modeling", "Financial Forecasting", "Academic Trend Mapping"] 
            },
            { 
              title: "Academic Operations", 
              desc: "Automated scheduling and resource management that eliminates administrative overhead.",
              items: ["Smart Timetabling", "Faculty Load Balancing", "Exam Management"] 
            },
            { 
              title: "Student Engagement", 
              desc: "Mobile-first portals that keep students connected to their academic progress.",
              items: ["Personalized Dashboards", "Integrated Communication", "Portfolio Building"] 
            },
            { 
              title: "Data Integration", 
              desc: "Securely connect your legacy systems to the modern cloud architecture of ACADGRID.",
              items: ["LMS Syncing", "Legacy Data Migration", "Real-time API Access"] 
            }
          ].map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-10 rounded-[2.5rem] bg-card/20 border border-border hover:bg-card/40 transition-all group"
            >
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-400 mb-8">{service.desc}</p>
              <ul className="space-y-3">
                {service.items.map((item, j) => (
                  <li key={j} className="flex items-center gap-3 text-sm text-gray-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent-blue" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
