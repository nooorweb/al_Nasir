import SectionTitle from "./SectionTitle";
import { motion, useReducedMotion } from "framer-motion";
import { useState, useEffect } from "react";

export default function CounterSection() {
  const reducedMotion = useReducedMotion();
  const [counts, setCounts] = useState({
    students: 0,
    courses: 0,
    instructors: 0,
    successRate: 0
  });
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!hasAnimated) return;

    const targetCounts = {
      students: 5000,
      courses: 15,
      instructors: 10,
      successRate: 95
    };

    if (reducedMotion) {
      setCounts(targetCounts);
      return;
    }

    const duration = 4000; // 4 seconds (slower)
    const interval = 50; // update every 50ms
    const steps = duration / interval;

    const increments = {
      students: targetCounts.students / steps,
      courses: targetCounts.courses / steps,
      instructors: targetCounts.instructors / steps,
      successRate: targetCounts.successRate / steps
    };

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      setCounts({
        students: Math.min(Math.floor(increments.students * currentStep), targetCounts.students),
        courses: Math.min(Math.floor(increments.courses * currentStep), targetCounts.courses),
        instructors: Math.min(Math.floor(increments.instructors * currentStep), targetCounts.instructors),
        successRate: Math.min(Math.floor(increments.successRate * currentStep), targetCounts.successRate)
      });

      if (currentStep >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, [hasAnimated, reducedMotion]);

  const stats = [
    {
      icon: "fas fa-users",
      count: counts.students,
      suffix: "+",
      label: "Happy Students",
      color: "text-primary"
    },
    {
      icon: "fas fa-book",
      count: counts.courses,
      suffix: "+",
      label: "Professional Courses",
      color: "text-primary0"
    },
    {
      icon: "fas fa-chalkboard-teacher",
      count: counts.instructors,
      suffix: "+",
      label: "Expert Instructors",
      color: "text-primary"
    },
    {
      icon: "fas fa-trophy",
      count: counts.successRate,
      suffix: "%",
      label: "Success Rate",
      color: "text-navy"
    }
  ];

  return (
    <section className="py-section bg-surface">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          onViewportEnter={() => setHasAnimated(true)}
          className="text-center mb-16"
        >
          <SectionTitle title="Our Impact in Numbers" description="Join thousands of students who have transformed their careers with the Global English Language & Computer Academy, Bannu" className="mb-0" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="w-20 h-20 bg-surface rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-border transition-all duration-300 transform group-hover:scale-110">
                <i className={`${stat.icon} text-3xl ${stat.color}`}></i>
              </div>
              <div className="text-4xl md:text-5xl font-bold mb-3 text-navy font-heading">
                {stat.count}{stat.suffix}
              </div>
              <div className="text-body font-semibold text-lg">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
