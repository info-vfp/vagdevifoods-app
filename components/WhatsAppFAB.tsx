import React from 'react';
import WhatsAppIcon from './WhatsAppIcon';
import { useWa } from '../context/useWa';

interface WhatsAppFABProps {
  link: string;
}

// Hidden on phones — MobileActionBar covers that case with larger, thumb-reachable targets.
const WhatsAppFAB: React.FC<WhatsAppFABProps> = ({ link }) => {
  const wa = useWa();
  return (
    <aside aria-label="WhatsApp">
    <a
      href={wa(link)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp the sales desk"
      className="hidden lg:flex fixed bottom-6 end-6 z-[90] w-14 h-14 rounded-full bg-brand-whatsapp text-white items-center justify-center shadow-[0_14px_34px_-10px_rgba(29,158,90,0.7)] transition-transform duration-300 hover:scale-110"
    >
      <WhatsAppIcon className="w-[27px] h-[27px]" />
    </a>
    </aside>
  );
};

export default WhatsAppFAB;
