import Link from "next/link";

export function SiteNav() {
  return (
    <nav className="nav" aria-label="Main">
      <div className="wrap nav-inner">
        <Link href="/" className="brand">Bone Appétit</Link>
        <div className="nav-links">
          <Link href="/#pricing">Shop</Link>
          <Link href="/wholesale">Wholesale</Link>
        </div>
      </div>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p>Bone Appétit. Made in India, sold abroad.</p>
        <Link href="/wholesale">Wholesale</Link>
      </div>
    </footer>
  );
}
