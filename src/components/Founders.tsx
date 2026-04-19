import { motion } from "motion/react";

export default function Founders() {
  return (
    <section className="py-20 relative overflow-hidden bg-card/30 backdrop-blur-sm border-y border-border">
      <div className="container max-w-7xl mx-auto px-6">
        {/* Centered titles */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-white text-sm font-semibold tracking-widest uppercase block">Meet Our Experts</span>
          <h2 className="text-accent-blue text-4xl md:text-5xl font-bold mt-2">Visionary Leadership in Education Innovation</h2>
        </motion.div>

        {/* Content and Image grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Abdul Malik (B.E., MBA) and Abdul Habill (B.E.) are Computer Science engineers and college mates who transformed their shared passion for technology into a mission-driven venture. With hands-on experience in building scalable platforms, managing real-world data systems, and delivering solutions across multiple client engagements, they identified a critical gap in how educational institutions handle data and workflows. Their journey  rooted in strong friendship, collaboration, and continuous innovation  led to the creation of ACADGRID, an enterprise platform designed to bring structure, intelligence, and efficiency into education systems. Backed by achievements including MSME recognition, Startup India support, and hackathon participation, they continue to build at the intersection of education and technology.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative group"
          >
            <div className="relative overflow-hidden rounded-2xl border border-border shadow-2xl">
              <img 
                src="/assets/founders.png"
                alt="Abdul Malik and Abdul Habill" 
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60" />
            </div>
            <motion.div 
              className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent-blue/10 rounded-full blur-3xl -z-10"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
            />
          </motion.div>
        </div>

        {/* New leadership content - full width matching grid span */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2"
          >
            <p className="text-gray-400 text-lg leading-relaxed">
              Back in college at Sethu Institute of Technology, Abdul Malik and Abdul Habill made a big impact. They helped create the rules and regulations for 2021 and 2022 for B.Tech courses like Computer Science &amp; Design (CSD), AI/ML, Cyber Security, IT, and Computer Science Engineering. They also led the PAC committee for the 2023 rules. They did a lot for Training and Placement too – teaching students coding, algorithms, logic problems, aptitude for tests like Logicall and Apptitter, and running bootcamps to show what engineering is all about. Abdul Malik was President of the ECO Club and Brand Ambassador for his school, Wisdom Matric Higher Secondary School. Abdul Habill led the CSE Department Association. Both of them were secretaries for the CSE department all through their 4 years of college.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
