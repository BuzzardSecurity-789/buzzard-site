import { phone } from "@/content/contacts";
import Icon from "@/components/icons";
import Link from "next/link";

export default function WhatsappButton() {
  return (
    <Link
      href={phone.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Buzzard Security on WhatsApp"
      className="fixed bottom-5.5 right-5.5 z-40 grid size-14.5 place-items-center rounded-full bg-whatsapp text-white shadow-wa transition-transform hover:scale-110"
    >
      <Icon name="whatsapp" className="size-7" />
    </Link>
  );
}
