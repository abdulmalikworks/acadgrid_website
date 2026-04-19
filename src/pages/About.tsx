import Hero from "@/src/components/Hero";
import { motion } from "motion/react";
import Founders from "@/src/components/Founders";

export default function About() {
  return (
    <div className="pb-32">
      <Hero
        title="Building the Future of Education Systems"
        subtitle="We are on a mission to redefine how educational institutions operate by providing a seamless, data-driven experience for administrators, educators, and students alike."
        rightElement={
          <div className="relative w-full max-w-lg aspect-square">
            <img 
              src="/assets/about.png" 
              alt="About ACADGRID" 
              className="w-full h-full object-contain rounded-[2.5rem] shadow-2xl"
            />
          </div>
        }
      />

      <Founders />

      <section className="container max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 py-20">
        <div>
          <h2 className="text-3xl font-bold mb-2">Why Choose AcadGrid?</h2>
          <p className="text-accent-blue font-semibold mb-6">Innovative Solutions for Tomorrow's Education.</p>
          <p className="text-gray-400 text-lg leading-relaxed mb-8">
            AcadGrid stands out as a trusted partner in the realm of Education and Institutional data solutions. Here’s why you should choose us:
          </p>
          <div className="space-y-6">
            {[
              { title: "Empowering Educators", desc: "Our platform automates administrative tasks, letting teachers focus on what matters most: student success." },
              { title: "Scalable Data Analytics", desc: "Unlock deep institutional intelligence with our cloud-native data engine that grows with your needs." },
              { title: "User-Centric Design", desc: "We build with a focus on simplicity and accessibility, ensuring a smooth experience for all stakeholders." }
            ].map((reason, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-6 h-6 rounded-full bg-accent-blue/20 flex items-center justify-center text-accent-blue text-xs mt-1 shrink-0">✓</div>
                <div>
                  <h4 className="font-bold mb-1">{reason.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{reason.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-card/20 border border-border p-10 rounded-[3rem] relative overflow-hidden flex items-center justify-center">
          <img 
            src="/assets/why.svg" 
            alt="Why Choose AcadGrid" 
            className=" object-contain rounded-[2.5rem] shadow-2xl"
          />
        </div>
      </section>
    </div>
  );
}
