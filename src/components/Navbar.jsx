function Navbar({ setPage }) {
  return (
    <nav className="bg-red-800 text-amber-100 flex justify-between items-center px-8 py-4 shadow">
      <h1 className="text-2xl font-bold">Noch 'n Biss</h1>

      <div className="space-x-6">
        <button className="hover:text-amber-300 transition" onClick={() => setPage("home")}>Home</button>
        <button className="hover:text-amber-300 transition" onClick={() => setPage("menu")}>Menu</button>
        <button className="hover:text-amber-300 transition" onClick={() => setPage("about")}>About Us</button>
        <button className="hover:text-amber-300 transition" onClick={() => setPage("reservations")}>Reservations</button>
      </div>
    </nav>
  );
}

export default Navbar;
