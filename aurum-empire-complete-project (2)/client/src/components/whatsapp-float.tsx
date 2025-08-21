import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat() {
  const handleWhatsAppClick = () => {
    // Replace with actual WhatsApp number
    window.open('https://wa.me/5511999999999', '_blank');
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className="whatsapp-float"
      data-testid="button-whatsapp"
      aria-label="Contact via WhatsApp"
    >
      <MessageCircle className="text-white text-2xl w-8 h-8" />
    </button>
  );
}