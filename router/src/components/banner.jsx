export default function Banners() {
  const banners = [
    {
      id: 1,
      title: "British Made Pocket Knife – Oak",
      image:
        "https://vela-kazan.myshopify.com/cdn/shop/files/h1-banner1.jpg?v=1691976333",
    },
    {
      id: 2,
      title: "TiChair Kimi No Isu Projecttle",
      image:
        "https://vela-kazan.myshopify.com/cdn/shop/files/h1-banner2.jpg?v=1691976334",
    },
    {
      id: 3,
      title: "Sweeper and Dustpan by Jan Kochanski",
      image:
        "https://vela-kazan.myshopify.com/cdn/shop/files/h1-banner1_420x231.jpg?v=1690860139",
    },
  ];

  return (
    <section className="bg-background py-16">
      <div className="max-w-8xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-6">
        {banners.map((item) => (
          <div
            key={item.id}
            className="relative overflow-hidden cursor-pointer group rounded-xl shadow-lg"
          >
           
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-[340px] object-cover transition-transform duration-500 group-hover:scale-105"
            />

            
            <div className="absolute inset-0 flex flex-col justify-center pl-8 bg-gradient-to-t from-black/40 via-black/10 to-transparent backdrop-blur-[2px] transition-all duration-500 group-hover:-translate-y-2">
              <h3 className="text-xl font-semibold text-foreground max-w-[240px] drop-shadow-lg">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm mt-2 font-medium">
                Discover Now
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
