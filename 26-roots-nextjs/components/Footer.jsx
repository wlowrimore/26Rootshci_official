export default function Footer() {
  return (
    <footer className="border-t border-[#e3d7c3] px-6 py-10 text-center text-muted">
      <p>
        <strong className="text-ink">26 Roots Handcrafted Instruments</strong> · Nashville, Tennessee
        <br />
        Memphis roots. Nashville built.
      </p>
      {/* Social profiles — claimed 2026-12-22 */}
      <p className="mt-4 space-x-3">
        <a href="https://www.facebook.com/26rootshci" target="_blank" rel="noreferrer" className="text-accent hover:underline">Facebook</a>
        <span>·</span>
        <a href="https://www.instagram.com/26rootshci" target="_blank" rel="noreferrer" className="text-accent hover:underline">Instagram</a>
        <span>·</span>
        <a href="https://www.tiktok.com/@26rootshci" target="_blank" rel="noreferrer" className="text-accent hover:underline">TikTok</a>
        <span>·</span>
        <a href="https://www.youtube.com/@26rootshci" target="_blank" rel="noreferrer" className="text-accent hover:underline">YouTube</a>
      </p>
      <p className="mt-3">
        <a href="mailto:support@26rootshci.com" className="text-accent hover:underline">support@26rootshci.com</a>
      </p>
    </footer>
  );
}
