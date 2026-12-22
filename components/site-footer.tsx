import Link from "next/link";
import { Brand } from "@/components/brand";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <Brand />
          <nav aria-label="Footer">
            <Link href="/about">About us</Link>
            <Link href="/services">Our services</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Care Quality Compliance</span>
          <nav aria-label="Legal">
            <Link href="/privacy">Privacy &amp; cookies</Link>
            <Link href="/accessibility">Accessibility</Link>
            <Link href="/terms">Terms of use</Link>
          </nav>
        </div>
        <p>We are independent of the Care Quality Commission (CQC). This website is not an emergency service.</p>
      </div>
    </footer>
  );
}
