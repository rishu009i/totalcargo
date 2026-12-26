import { ArrowUp, ArrowUpRight, Mail, Phone } from "lucide-react";
import { navigation, company, website, type Nav } from "../content/site";
import type { Channel } from "../types";
import { Logo } from "./Logo";
function WhatsApp() {
  return (
    <svg viewBox="0 0 24 24" width="23" height="23" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M12 1.3a10.55 10.55 0 0 0-9.1 15.9L1.5 22.7l5.63-1.47A10.56 10.56 0 1 0 12 1.3ZM3.27 11.86A8.75 8.75 0 1 1 7.6 19.4l-.33-.2-3.23.85.86-3.14-.21-.34a8.69 8.69 0 0 1-1.42-4.71ZM8.9 6.98c-.29 0-.63.04-.89.33-.3.32-1.08 1.06-1.08 2.48s1.02 2.86 1.17 3.06c.16.2 2.1 3.22 5.11 4.4 2.53.97 3.05.66 3.61.62.53-.05 1.76-.76 2-1.47.25-.73.25-1.35.18-1.48-.07-.13-.27-.2-.57-.35-.3-.15-1.76-.88-2.02-.96-.27-.1-.47-.16-.67.15-.19.3-.76.96-.92 1.16-.18.2-.34.23-.65.08-.28-.14-1.25-.47-2.38-1.47a9.33 9.33 0 0 1-1.63-2.02c-.18-.3-.02-.46.1-.61.13-.13.31-.34.46-.52.14-.17.19-.29.29-.49.1-.2.05-.38-.02-.52-.08-.16-.65-1.63-.91-2.22-.21-.53-.46-.61-.67-.61z"
      />
    </svg>
  );
}
export function Footer({
  navigate,
  contact,
}: {
  navigate: (id: Nav) => void;
  contact: (channel: Channel) => void;
}) {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="closeout">
          <div>
            <h2 className="title">Let’s move your freight.</h2>
            <p>Tell us where your goods need to go and when.</p>
          </div>
          <button className="action" onClick={() => navigate("contact")}>
            Contact us <ArrowUpRight size={19} />
          </button>
        </div>
        <div className="footer-grid">
          <a aria-label={website + " home"} href="#home">
            <Logo />
          </a>
          <div className="foot-links">
            {navigation
              .filter(([id]) => id !== "home" && id !== "contact")
              .map(([to, label]) => (
                <button className="caps" key={to} onClick={() => navigate(to)}>
                  {label}
                </button>
              ))}
            <button className="caps" onClick={() => navigate("tracking")}>
              Tracking
            </button>
          </div>
          <div className="contact-icons">
            <button
              className="round"
              title="Phone"
              aria-label="Contact by phone"
              onClick={() => contact("Phone")}
            >
              <Phone size={20} />
            </button>
            <button
              className="round"
              title="WhatsApp"
              aria-label="Contact by WhatsApp"
              onClick={() => contact("WhatsApp")}
            >
              <WhatsApp />
            </button>
            <button
              className="round"
              title="Email"
              aria-label="Contact by email"
              onClick={() => contact("Email")}
            >
              <Mail size={21} />
            </button>
          </div>
        </div>
        <div className="copyright">
          <span>
            © {new Date().getFullYear()} {company}. All rights reserved.
          </span>
          <button className="caps" onClick={() => navigate("home")}>
            Back to top <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
