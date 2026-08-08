import { Menu, Search, UserRound } from "lucide-react";

const navigation = ["Shop", "Get Refills", "About", "Glog"];

export default function Header() {
  return (
    <header className="hero-header">
      <a className="wordmark" href="#top" aria-label="Graza home">
        GRAZA
      </a>

      <div className="desktop-navigation">
        <nav aria-label="Main navigation">
          {navigation.map((item) => (
            <a href={`#${item.toLowerCase().replace(" ", "-")}`} key={item}>
              {item}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="round-control" aria-label="Search">
            <Search aria-hidden="true" size={20} strokeWidth={1.8} />
          </button>
          <button className="round-control" aria-label="Account">
            <UserRound aria-hidden="true" size={20} strokeWidth={1.65} />
          </button>
          <button className="cart-control">Cart [0]</button>
        </div>
      </div>

      <button className="mobile-menu" aria-label="Open menu">
        <Menu aria-hidden="true" size={25} strokeWidth={1.8} />
      </button>
    </header>
  );
}
