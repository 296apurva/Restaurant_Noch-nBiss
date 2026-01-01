function About() {
  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold text-red-800 mb-6 text-center">
        About Us
      </h2>

      <p className="text-lg leading-relaxed text-gray-700 text-center">
        Noch ’n Biss is a cozy fusion restaurant focused on comfort food
        inspired by global street traditions, reimagined with warmth,
        spice, and care.
        <br /><br />
        Our goal is simple — to serve food that feels familiar, comforting,
        and memorable, whether you’re dining alone or with loved ones.
      </p>

      {/* Divider */}
      <div className="mt-10 border-t border-amber-300 pt-6 text-center">
        <p className="text-lg font-semibold text-red-700">
          Owner
        </p>
        <p className="text-gray-800">
          Apurva Karan
        </p>

        <p className="mt-4 text-lg font-semibold text-red-700">
          Contact [Don't contact me in real. I don't own a restaurant lol!]
        </p>
        <p className="text-gray-800">
          apurva.karan29@gmail.com
        </p>
        </div>
    </div>
  );
}

export default About;
