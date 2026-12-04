import logo from "../assets/logo.webp";

export function Header() {
  return (
    <>
      <header className="site-header">
        <a className="pill" href="#reservas">Reservar</a>
      </header>
      <div className="logo-fixed">
        <img src={logo} alt="Urban Studio, barbería urbana" width={920} height={340} />
      </div>
    </>
  );
}
