import { Star, StarHalf, Star as StarOutline } from "lucide-react";
import { useSelector } from "react-redux";

function StarRating({ rating = 0, max = 5 }) {
  const stars = [];

  for (let i = 1; i <= max; i++) {
    if (i <= rating) {
      stars.push(<Star key={i} size={20} fill="#F5A623" stroke="none" />);
    } else if (i - 0.5 === rating) {
      stars.push(<StarHalf key={i} size={20} fill="#F5A623" stroke="none" />);
    } else {
      stars.push(<StarOutline key={i} size={20} fill="none" stroke="#ccc" />);
    }
  }

  return <div className="flex gap-1 mb-4">{stars}</div>;
}

function TestimonialCard({ testimonial, index }) {
  return (
    <div
      className="bg-white border border-gray-200 rounded-2xl p-7 flex flex-col justify-between gap-5 shadow-md cursor-default
                 transform transition-all duration-200 hover:shadow-xl hover:-translate-y-1"
      style={{
        animation: `fadeSlideUp 0.5s ease both`,
        animationDelay: `${index * 0.12}s`,
      }}
    >
      {/* Stars + text */}
      <div>
        <StarRating rating={testimonial.rating} />
        <p className="text-gray-700 text-sm leading-relaxed">
          "{testimonial.text}"
        </p>
      </div>

      {/* Author */}
      <div className="flex items-center gap-3">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
        />
        <div>
          <p className="text-gray-900 font-semibold text-sm">
            {testimonial.name}
          </p>
          <p className="text-gray-500 text-xs">{testimonial.role}</p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const TESTIMONIALS = useSelector((state) => state.app.TESTIMONIALS || []);

  return (
    <section className="py-16 px-6 max-w-[1200px] mx-auto">
      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Section heading */}
      <div className="mb-10 text-left">
        <h2 className="text-[clamp(20px,3vw,30px)] font-extrabold text-gray-900 mb-2">
          Ce que disent nos utilisateurs
        </h2>
        <p className="text-gray-500 text-sm max-w-[480px]">
          Des milliers de personnes font confiance à RentAll chaque jour.
        </p>
      </div>

      {/* Cards grid */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <TestimonialCard key={t.id} testimonial={t} index={i} />
        ))}
      </div>
    </section>
  );
}
