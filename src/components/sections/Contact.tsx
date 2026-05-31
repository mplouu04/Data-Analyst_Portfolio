"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, Linkedin, Send, CheckCircle, AlertCircle } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { siteConfig } from "@/lib/metadata";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function Contact() {
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const shouldReduceMotion = useReducedMotion();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    defaultValues: {
      subject: "general",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;

      if (formspreeId) {
        const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error("Form submission failed");
      } else {
        const mailtoLink = `mailto:${siteConfig.links.email}?subject=${encodeURIComponent(
          `[Portfolio] ${data.subject} - ${data.name}`
        )}&body=${encodeURIComponent(
          `From: ${data.name} (${data.email})\n\n${data.message}`
        )}`;
        const anchor = document.createElement("a");
        anchor.href = mailtoLink;
        anchor.click();
      }

      setSubmitStatus("success");
      reset();
      setTimeout(() => setSubmitStatus("idle"), 5000);
    } catch {
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus("idle"), 5000);
    }
  };

  return (
    <SectionWrapper id="contact" subtitle="Get In Touch" title="Let's Connect">
      <div className="grid gap-12 lg:grid-cols-2">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-lg leading-relaxed text-muted">
            I&apos;m currently open to data analyst opportunities, freelance projects, and
            collaborations. Whether you have a question or just want to say hi, feel free to
            reach out.
          </p>

          <div className="mt-8 space-y-4">
            <a
              href={`mailto:${siteConfig.links.email}`}
              className="flex items-center gap-3 text-foreground transition-colors duration-200 hover:text-primary cursor-pointer"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Mail className="h-5 w-5 text-primary" aria-hidden="true" />
              </div>
              <span>{siteConfig.links.email}</span>
            </a>
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-foreground transition-colors duration-200 hover:text-primary cursor-pointer"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Linkedin className="h-5 w-5 text-primary" aria-hidden="true" />
              </div>
              <span>LinkedIn Profile</span>
            </a>
          </div>

          <div className="mt-8 rounded-xl border border-border bg-white/5 p-6">
            <p className="text-sm text-muted">
              Prefer a direct download? Grab my latest resume:
            </p>
            <Button
              variant="secondary"
              className="mt-4"
              onClick={() => window.open("/cv.pdf", "_blank")}
            >
              Download CV / Resume
            </Button>
          </div>
        </motion.div>

        <motion.form
          initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5 rounded-xl border border-border bg-white/5 p-6 backdrop-blur md:p-8"
          noValidate
        >
          <div>
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              placeholder="Your name"
              className="mt-2"
              {...register("name", { required: "Name is required" })}
              aria-invalid={errors.name ? "true" : "false"}
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-400" role="alert">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="your.email@example.com"
              className="mt-2"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email address",
                },
              })}
              aria-invalid={errors.email ? "true" : "false"}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-400" role="alert">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="subject">Subject</Label>
            <select
              id="subject"
              className="mt-2 flex h-11 w-full rounded-lg border border-border bg-surface px-4 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
              {...register("subject", { required: true })}
            >
              <option value="job">Job Opportunity</option>
              <option value="collaboration">Collaboration</option>
              <option value="general">General Inquiry</option>
            </select>
          </div>

          <div>
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              placeholder="Tell me about your project or opportunity..."
              className="mt-2"
              {...register("message", {
                required: "Message is required",
                minLength: { value: 10, message: "Message must be at least 10 characters" },
              })}
              aria-invalid={errors.message ? "true" : "false"}
            />
            {errors.message && (
              <p className="mt-1 text-sm text-red-400" role="alert">
                {errors.message.message}
              </p>
            )}
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? (
              "Sending..."
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                Send Message
              </>
            )}
          </Button>

          {submitStatus === "success" && (
            <div
              className="flex items-center gap-2 rounded-lg bg-success/20 p-3 text-sm text-success"
              role="status"
            >
              <CheckCircle className="h-4 w-4" aria-hidden="true" />
              Message sent successfully!
            </div>
          )}

          {submitStatus === "error" && (
            <div
              className="flex items-center gap-2 rounded-lg bg-red-500/20 p-3 text-sm text-red-400"
              role="alert"
            >
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
              Something went wrong. Please try emailing directly.
            </div>
          )}
        </motion.form>
      </div>
    </SectionWrapper>
  );
}
