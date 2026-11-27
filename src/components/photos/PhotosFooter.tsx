import Link from "next/link";
import { SITE } from "@/lib/content";
import SocialLinks from "@/components/shared/SocialLinks";

export default function PhotosFooter() {
  return (
    <footer className="night-footer">
      <span className="night-footer__mark">{SITE.name}</span>
      <div className="night-footer__links">
        <Link href="/" className="m-link">
          Index
        </Link>
        <SocialLinks variant="text" />
      </div>
    </footer>
  );
}
