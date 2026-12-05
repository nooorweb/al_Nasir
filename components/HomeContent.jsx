import Link from "next/link";
import { ArrowUpRight, BookOpen, MessageCircle, ReceiptText } from "lucide-react";
import ProgramDirectory from "./ProgramDirectory";
import { site } from "../data/site";

export default function HomeContent() {
  const shortcuts = [
    { href: site.pages.courses.path, icon: BookOpen },
    { href: site.pages.fees.path, icon: ReceiptText },
    { href: site.ui.applyHref, icon: MessageCircle },
  ];

  return (
    <>
      <div className="shortcut-strip">
        <ul className="editorial-wrap shortcut-list">
          {shortcuts.map(({ href, icon: Icon }, index) => href && <li key={href}>
            <Link href={href}><Icon size={23} aria-hidden="true" /><span>{site.pages.home.highlights[index]}</span><ArrowUpRight size={15} aria-hidden="true" /></Link>
          </li>)}
        </ul>
      </div>
      <div className="editorial-wrap directory-wrap"><ProgramDirectory /></div>
    </>
  );
}
