import { Link } from "react-router-dom";
import PublicLayout from "@/components/layout/PublicLayout";
import { motion } from "framer-motion";
import { ShieldCheck, Users, Award, ArrowRight } from "lucide-react";

const features = [
  { icon: ShieldCheck, title: "Verified Skills", desc: "Skill assessments with badge verification system" },
  { icon: Users, title: "Alumni Network", desc: "Connect with verified alumni for mentorship & referrals" },
  { icon: Award, title: "Gold Badge", desc: "Stand out with top-tier verification and portfolio showcase" },
];

export default function Index() {
  return (
    <PublicLayout>
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-primary/10 text-primary mb-6">
              The Verified Campus Network
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Where Talent Meets<br />
              <span className="text-primary">Opportunity</span>
            </h1>
            <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto">
              CampusConnect bridges verified students with alumni networks. Build your portfolio, earn verification badges, and get referred to top opportunities.
            </p>
            <div className="flex items-center justify-center gap-4 mt-8">
              <Link to="/register">
                <motion.span whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl gradient-primary text-primary-foreground font-semibold text-sm">
                  Get Started <ArrowRight className="w-4 h-4" />
                </motion.span>
              </Link>
              <Link to="/login" className="px-6 py-3 rounded-xl border border-border text-foreground font-medium text-sm hover:bg-accent transition-colors">
                Sign In
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 px-6 bg-muted/50">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-card border border-border rounded-xl p-6 hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
