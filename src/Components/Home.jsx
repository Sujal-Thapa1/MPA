const menuCategories = [
  {
    id: 1,
    name: "EPIC BUCKET OF THE DAY",
    image: "../../public/images/home1.jpg",
  },
  {
    id: 2,
    name: "GOLD EDITION",
    image: "../../public/images/home2.webp",
  },
  {
    id: 3,
    name: "BOX MEALS",
    image: "../../public/images/boxMeal.jpg",
  },
  {
    id: 4,
    name: "VARIETY BUCKETS",
    image: "../../public/images/leg.webp",
  },
  {
    id: 5,
    name: "FIRE CHICKEN LEG",
    image: "../../public/images/background.jpg",
  },
];

export default function Home() {
  return (
    <div className="max-w-screen-xl mx-auto px-6 py-10">
      <h2 className="text-xl font-bold mb-8">BROWSE MENU CATEGORIES</h2>
      <div className="grid grid-cols-4 gap-6">
        <div className="col-span-2 bg-gray-100 flex flex-col items-center">
          <div className="w-full h-96 bg-gray-300 mb-4">
            <img
              src={menuCategories[0].image}
              className="w-full h-full "
              alt=""
            />
          </div>
          <div className="text-center font-bold">{menuCategories[0].name}</div>
        </div>
        {menuCategories.slice(1).map((category) => (
          <div
            key={category.id}
            className="bg-gray-100 flex flex-col items-center"
          >
            <div className="w-full h-52 mb-4">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-center font-bold pt-4">{category.name}</div>
          </div>
        ))}
        ))
      </div>
    </div>
  );
}
