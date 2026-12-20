import { phone } from "@/content/contacts";
import Icon from "@/components/icons";

export default function WhatsappButton() {
  return (
    <a
      href={phone.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Buzzard Security on WhatsApp"
      className="fixed bottom-6 right-6 z-40 grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-float transition-[background-color,transform] duration-150 ease-out hover:bg-whatsapp-hover active:scale-95"
    >
      <Icon name="whatsapp" className="size-7" />
    </a>
  );
}
