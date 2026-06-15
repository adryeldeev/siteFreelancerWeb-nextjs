import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa6";

type FloatingWhatsappButtonProps = {
  whatsappUrl: string;
};

export default function FloatingWhatsappButton({
  whatsappUrl,
}: FloatingWhatsappButtonProps) {
  return (
    <Link
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-5 right-5 z-[60] inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.35)] transition-transform duration-200 hover:scale-105 hover:bg-[#20bd5a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-white md:bottom-7 md:right-7"
    >
      <FaWhatsapp size={30} />
    </Link>
  );
}