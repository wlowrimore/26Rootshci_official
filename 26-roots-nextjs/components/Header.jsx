export default function Header() {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b border-[#e3d7c3] bg-paper/95 px-6 py-4">
      <div className="text-xl font-bold tracking-wide">
        26 <span className="text-accent">Roots</span> Handcrafted Instruments
      </div>
      <nav className="hidden gap-6 text-[15px] sm:flex">
        <a href="#story" className="hover:text-accent">Story</a>
        <a href="#builds" className="hover:text-accent">Builds</a>
        <a href="#custom" className="hover:text-accent">Custom</a>
        <a href="#list" className="hover:text-accent">Build List</a>
      </nav>
    </header>
  );
}
