import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  PlusCircle,
  Search,
  ShieldCheck,
  Zap,
  MousePointerClick,
} from "lucide-react";
import MobileMarketingIllustration from "../assets/illustrations/MobileMarketingIllustration.svg";

const WHY_ITEMS = [
  { icon: ShieldCheck, label: "Sécurisé", color: "#1a6ef5", bg: "#EEF4FF" },
  { icon: Zap, label: "Rapide", color: "#f5a623", bg: "#FFF8EE" },
  {
    icon: MousePointerClick,
    label: "Facile à utiliser",
    color: "#22c55e",
    bg: "#EDFFF5",
  },
];

export default function CTABanner() {
  return (
    <section className="max-w-[1200px] mx-auto px-6 py-12 grid lg:grid-cols-2 gap-6 font-sans">
      {/* ── Left CTA Card ── */}
      <div className="relative bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-10 flex items-center justify-between overflow-hidden shadow-lg animate-fadeIn">
        {/* Text & Buttons */}
        <div className="z-10 flex-1">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">
            Publier une annonce
          </h2>
          <p className="text-gray-600 mb-6">
            Proposez ou recherchez facilement
          </p>
          <div className="flex gap-3 flex-wrap">
            <Link
              to="/AjouterAnnonce"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-lg text-white font-bold bg-blue-600 hover:shadow-lg hover:-translate-y-1 transition-transform"
            >
              <PlusCircle size={18} /> Je propose
            </Link>
            <Link
              to="/annonces"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-lg font-bold border-2 border-blue-200 text-blue-600 hover:bg-blue-50 hover:shadow-md transition"
            >
              <Search size={18} /> Je recherche
            </Link>
          </div>
        </div>

        {/* Floating SVG illustration */}
        <div className="flex-shrink-0 w-[160px] h-[160px] lg:w-[200px] lg:h-[200px]">
          <motion.div
            initial={{ y: 0 }}
            animate={{ y: [-8, 8, -8] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <img
              src={MobileMarketingIllustration}
              alt="illustration"
              className="w-full h-full object-contain bg-col"
              style={{ fill: "#1a6ef5" }}
            />
          </motion.div>
        </div>

        {/* Decorative blob */}
        <div className="absolute -right-5 -bottom-5 w-24 h-24 rounded-full bg-blue-100/30" />
      </div>

      {/* ── Right: Why RentAll ── */}
      <div className="bg-white border border-gray-200 rounded-2xl p-10 flex flex-col justify-center shadow-md animate-fadeIn delay-150">
        <h2 className="text-2xl font-extrabold text-gray-900 mb-8">
          Pourquoi choisir RentAll ?
        </h2>
        <div className="grid grid-cols-3 gap-6">
          {WHY_ITEMS.map(({ icon: Icon, label, color, bg }, i) => (
            <motion.div
              key={label}
              className="flex flex-col items-center gap-2"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center"
                style={{ background: bg }}
              >
                <Icon size={28} color={color} strokeWidth={1.8} />
              </div>
              <p className="text-xs font-bold text-center text-gray-900">
                {label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.5s ease both; }
        .delay-150 { animation-delay: 0.15s; }
      `}</style>
    </section>
  );
}
