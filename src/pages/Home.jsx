function Home() {
  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-gradient-to-b from-amber-50 to-amber-100 px-6">
      <div className="max-w-3xl text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-red-800 leading-tight">
          Where Comfort <br /> Meets Craft
        </h1>

        <p className="mt-6 text-lg md:text-xl text-gray-700">
          At <span className="font-semibold text-red-700">Noch 'n Biss</span>,
          we serve soul-warming dishes inspired by street food traditions,
          reimagined with love, spice, and elegance.
        </p>

        <div className="mt-10 flex justify-center gap-4 flex-wrap">
          <button
            className="bg-red-800 text-amber-100 px-8 py-3 rounded-full text-lg font-medium
                       hover:bg-red-900 transition shadow-md"
          >
            View Menu
          </button>

          <button
            className="border-2 border-red-800 text-red-800 px-8 py-3 rounded-full text-lg font-medium
                       hover:bg-red-800 hover:text-amber-100 transition"
          >
            Reserve a Table
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;
