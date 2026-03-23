import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import image from "../assets/rentall-removebg-preview.png";

const ABOUT_LINKS = [
  { label: "Blog", to: "/blog" },
  { label: "Services", to: "/services" },
  { label: "FAQs", to: "/faqs" },
  { label: "Conditions générales", to: "/terms" },
  { label: "Contactez-nous", to: "/contact" },
];

const QUICK_LINKS = [
  { label: "Entrer en contact", to: "/contact" },
  { label: "Centre d'aide", to: "/aide" },
  { label: "Chat en direct", to: "/chat" },
  { label: "Comment ça fonctionne", to: "/how-it-works" },
];

const CATEGORIES = [
  { label: "Voitures", to: "/annonces?cat=voitures" },
  { label: "Immobilier", to: "/annonces?cat=immobilier" },
  { label: "Terrains", to: "/annonces?cat=terrains" },
];

const SOCIALS = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer
      style={{
        background:
          "linear-gradient(135deg, #1a6ef5 0%, #1558d6 60%, #1245b8 100%)",
        borderRadius: "24px 24px 0 0",
        marginTop: "48px",
        color: "white",
        fontFamily: "'Poppins', 'Segoe UI', sans-serif",
      }}
    >
      {/* ── Main grid ── */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "56px 32px 40px",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "40px",
        }}
        className="footer-grid"
      >
        {/* À Propos */}
        <div>
          <h3
            style={{
              fontWeight: 700,
              fontSize: "15px",
              marginBottom: "20px",
              letterSpacing: "0.02em",
            }}
          >
            À Propos
          </h3>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {ABOUT_LINKS.map(({ label, to }) => (
              <li key={label}>
                <Link
                  to={to}
                  style={{
                    color: "rgba(255,255,255,0.82)",
                    textDecoration: "none",
                    fontSize: "14px",
                    transition: "color 0.15s",
                  }}
                  onMouseEnter={(e) => (e.target.style.color = "#fff")}
                  onMouseLeave={(e) =>
                    (e.target.style.color = "rgba(255,255,255,0.82)")
                  }
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Liens Rapides */}
        <div>
          <h3
            style={{
              fontWeight: 700,
              fontSize: "15px",
              marginBottom: "20px",
              letterSpacing: "0.02em",
            }}
          >
            Liens Rapides
          </h3>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            {QUICK_LINKS.map(({ label, to }) => (
              <li key={label}>
                <Link
                  to={to}
                  style={{
                    color: "rgba(255,255,255,0.82)",
                    textDecoration: "none",
                    fontSize: "14px",
                    transition: "color 0.15s",
                  }}
                  onMouseEnter={(e) => (e.target.style.color = "#fff")}
                  onMouseLeave={(e) =>
                    (e.target.style.color = "rgba(255,255,255,0.82)")
                  }
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Popular Categories */}
        <div>
          <h3
            style={{
              fontWeight: 700,
              fontSize: "15px",
              marginBottom: "20px",
              letterSpacing: "0.02em",
            }}
          >
            Popular Categories
          </h3>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {CATEGORIES.map(({ label, to }) => (
              <li key={label}>
                <Link
                  to={to}
                  style={{
                    color: "rgba(255,255,255,0.82)",
                    textDecoration: "none",
                    fontSize: "14px",
                    transition: "color 0.15s",
                  }}
                  onMouseEnter={(e) => (e.target.style.color = "#fff")}
                  onMouseLeave={(e) =>
                    (e.target.style.color = "rgba(255,255,255,0.82)")
                  }
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Notre application mobile */}
        <div>
          <h3
            style={{
              fontWeight: 700,
              fontSize: "15px",
              marginBottom: "20px",
              letterSpacing: "0.02em",
            }}
          >
            Notre application mobile
          </h3>

          {/* App Store Button */}
          <a
            href="#"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              background: "rgba(255,255,255,0.15)",
              borderRadius: "12px",
              padding: "10px 16px",
              marginBottom: "10px",
              textDecoration: "none",
              color: "white",
              transition: "background 0.2s",
              backdropFilter: "blur(4px)",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "rgba(255,255,255,0.25)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "rgba(255,255,255,0.15)")
            }
          >
            {/* Apple icon */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            <div>
              <div style={{ fontSize: "10px", opacity: 0.8, lineHeight: 1 }}>
                Download on the
              </div>
              <div
                style={{ fontSize: "14px", fontWeight: 600, lineHeight: 1.4 }}
              >
                Apple Store
              </div>
            </div>
          </a>

          {/* Google Play Button */}
          <a
            href="#"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              background: "rgba(255,255,255,0.15)",
              borderRadius: "12px",
              padding: "10px 16px",
              marginBottom: "20px",
              textDecoration: "none",
              color: "white",
              transition: "background 0.2s",
              backdropFilter: "blur(4px)",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "rgba(255,255,255,0.25)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "rgba(255,255,255,0.15)")
            }
          >
            {/* Google Play icon */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
              <path d="M3.18 23.76c.3.17.64.24.99.2L15.66 12 12 8.34 3.18 23.76zm17.29-10.1L17.6 12l2.87-1.66-2.47-4.28-2.87 1.66V4.24L3.27.25C2.93.08 2.56.06 2.22.2L14.4 12 2.22 23.8c.34.14.71.12 1.05-.05l11.86-6.86 2.87 1.66 2.47-4.29zM4.17.48L15.66 12 4.17 23.52c-.28-.19-.47-.5-.47-.85V1.33c0-.35.19-.66.47-.85z" />
            </svg>
            <div>
              <div style={{ fontSize: "10px", opacity: 0.8, lineHeight: 1 }}>
                Get in on
              </div>
              <div
                style={{ fontSize: "14px", fontWeight: 600, lineHeight: 1.4 }}
              >
                Google Play
              </div>
            </div>
          </a>

          {/* Social */}
          <p
            style={{ fontWeight: 700, fontSize: "15px", marginBottom: "12px" }}
          >
            Connectez-vous avec nous
          </p>
          <div style={{ display: "flex", gap: "12px" }}>
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.18)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  transition: "background 0.2s",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "rgba(255,255,255,0.35)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "rgba(255,255,255,0.18)")
                }
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.2)",
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "16px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "8px",
        }}
      >
        <p
          style={{
            fontSize: "13px",
            color: "rgba(255,255,255,0.7)",
            margin: 0,
          }}
        >
          &copy; {new Date().getFullYear()} RentAll. Tous droits réservés.
        </p>
        <div style={{ display: "flex", gap: "20px" }}>
          <Link
            to="/privacy"
            style={{
              fontSize: "13px",
              color: "rgba(255,255,255,0.7)",
              textDecoration: "none",
            }}
          >
            Confidentialité
          </Link>
          <Link
            to="/terms"
            style={{
              fontSize: "13px",
              color: "rgba(255,255,255,0.7)",
              textDecoration: "none",
            }}
          >
            Conditions d'utilisation
          </Link>
        </div>
      </div>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 520px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
