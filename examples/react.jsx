// Composant React : charge le widget une fois, puis affiche la carte partenaire.
import { useEffect } from "react";

export function LapsoPartner({ code, theme = "light", size = "normal" }) {
  useEffect(() => {
    if (document.querySelector('script[src="https://trylapso.com/partner.js"]')) return;
    const s = document.createElement("script");
    s.src = "https://trylapso.com/partner.js";
    s.async = true;
    document.head.appendChild(s);
  }, []);
  return <lapso-partner code={code} theme={theme} size={size} />;
}
