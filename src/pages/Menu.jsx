import MenuCard from "../components/MenuCard.jsx";
import AlooTikki from "../assets/AlooTikki.png";
import Germknödel from "../assets/Germknödel.png";
import Käsespätzle from "../assets/Käsespätzle.png";


const menuItems = [
  {
    name: "Käsespätzle",
    description: "Soft spätzle tossed in melted cheese, finished with crispy onions. Pure comfort.",
    price: "$12",
    image: Käsespätzle,
  },
  {
    name: "Aloo Tikki",
    description: "Crispy potato pancakes, freshly fried. Crunchy outside, soft inside, will remind you of Kartoffelpuffer.",
    price: "$10",
    image: AlooTikki
  },
  {
    name: "Germknödel",
    description: "Steamed yeast dumpling with plum filling, vanilla sauce, poppy seeds.",
    price: "$8",
    image: Germknödel
  },
];

function Menu() {
  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold text-red-600 mb-6 text-center">
        Our Menu
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {menuItems.map((item, index) => (
          <MenuCard key={index} item={item} />
        ))}
      </div>
    </div>
  );
}

export default Menu;
