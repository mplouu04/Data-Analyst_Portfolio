"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { CertBadge } from "@/components/ui/CertBadge";
import { certifications } from "@/data/certifications";

export function Certifications() {
  const shouldReduceMotion = useReducedMotion();
  const featured = certifications.filter((c) => c.featured);
  const others = certifications.filter((c) => !c.featured);

  return (
    <SectionWrapper
      id="certifications"
      subtitle="Achievements"
      title="Certifications & Credentials"
    >
      <div className="relative">
        <div
          className="absolute left-4 top-0 hidden h-full w-px bg-border md:left-1/2 md:block"
          aria-hidden="true"
        />

        <div className="space-y-8">
          {featured.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={shouldReduceMotion ? false : { opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className={`relative md:w-1/2 ${
                index % 2 === 0 ? "md:mr-auto md:pr-12" : "md:ml-auto md:pl-12"
              }`}
            >
              <div
                className="absolute hidden h-3 w-3 rounded-full bg-primary md:block"
                style={{
                  [index % 2 === 0 ? "right" : "left"]: "-6px",
                  top: "24px",
                }}
                aria-hidden="true"
              />
              <CertBadge cert={cert} />
            </motion.div>
          ))}
        </div>

        {others.length > 0 && (
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {others.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <CertBadge cert={cert} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </SectionWrapper>
  );
}
