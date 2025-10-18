export default function Brands() {
  const brands = [
    {
      id: 1,
      image: "https://vela-kazan.myshopify.com/cdn/shop/files/logo_image1_210x100.png?v=1613719814",
      name: "Walkers",
    },
    {
      id: 2,
      image: "https://vela-kazan.myshopify.com/cdn/shop/files/logo_image2_210x100.png?v=1613719814",
      name: "The Mountains",
    },
    {
      id: 3,
      image: "https://vela-kazan.myshopify.com/cdn/shop/files/logo_image3_210x100.png?v=1613719814",
      name: "Vintage",
    },
    {
      id: 4,
      image: "https://vela-kazan.myshopify.com/cdn/shop/files/logo_image4_210x100.png?v=1613719815",
      name: "Beer Station",
    },
    {
      id: 5,
      image: "https://vela-kazan.myshopify.com/cdn/shop/files/logo_image5_210x100.png?v=1613719815",
      name: "Bortolini",
    },
  ];

  return (
    <section className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-8xl mx-1 px-1">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 items-center justify-items-center">
          {brands.map((brand) => (
            <div
              key={brand.id}
              className="opacity-60 hover:opacity-100 transition-opacity duration-300"
            >
              <img
                src={brand.image}
                alt={brand.name}
                className="h-50 object-contain grayscale hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
