export default function FeaturedProducts() {
  const features = [
    {
      id: 1,
      category: "Products Essentials",
      title: "Bottle With Wooden Cork",
      description:
        "The Newtown sofa range is the first product Jonas Wagell has designed for Zaozuo, but one of the last to be finalized and launched.",
      price: "$196.98",
      image:
        "https://vela-kazan.myshopify.com/cdn/shop/files/h1-banner2_950x457.jpg?v=1690860139",
    },
    {
      id: 2,
      category: "Products Furniture",
      title: "Hauteville Plywood Chair",
      description:
        "Mirum est notare quam littera gothica, quam nunc putamus parum claram, anteposuerit litterarum formas.",
      price: "$396.90",
      image:
        "https://vela-kazan.myshopify.com/cdn/shop/files/h1-banner4_950x457.jpg?v=1690860139",
    },
  ];

  return (
    <section className="bg-[#f8f8f8]">
      <div className="flex flex-col md:flex-row w-full gap-8">
        {features.map((item, index) => (
          <div
            key={item.id}
            className="flex flex-col md:flex-row items-center justify-between w-full md:w-1/2 bg-[#f8f8f8] py-20 px-10"
          >
           
            <div className="w-full md:w-1/2 space-y-4 text-left">
              <p className="text-[#b47a38] font-semibold text-sm uppercase tracking-wide">
                {item.category}
              </p>
              <h2 className="text-2xl font-bold text-gray-900">
                {item.title}
              </h2>
              <p className="text-gray-600 leading-relaxed text-[15px]">
                {item.description}
              </p>
              <button className="mt-4 border border-gray-800 text-gray-800 font-semibold px-6 py-3 text-sm uppercase tracking-wider hover:bg-gray-900 hover:text-white transition-all duration-300">
                Buy Now{" "}
                <span className="text-[#b47a38] font-bold ml-1">
                  {item.price}
                </span>
              </button>
            </div>

            <div className="w-full md:w-1/2 flex justify-center mt-6 md:mt-0">
              <img
                src={item.image}
                alt={item.title}
                className="w-[260px] h-auto object-contain"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
