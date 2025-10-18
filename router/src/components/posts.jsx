export default function Posts() {
  const posts = [
    {
      id: 1,
      title: "Anteposuerit litterarum formas.",
      image:
        "https://vela-kazan.myshopify.com/cdn/shop/articles/1_800x515.jpg?v=1511574495",
      author: "Mr Admin",
      date: "November 16, 2017",
      desc: "Diga, Koma and Torus are three kitchen utensils designed for Ommo, a new design-oriented brand introduced at the Ambiente show in February 2016. Minimalist approach,...",
    },
    {
      id: 2,
      title: "Anteposuerit litterarum formas.",
      image:
        "https://vela-kazan.myshopify.com/cdn/shop/articles/2_800x515.jpg?v=1511574521",
      author: "Mr Admin",
      date: "November 06, 2017",
      desc: "Diga, Koma and Torus are three kitchen utensils designed for Ommo, a new design-oriented brand introduced at the Ambiente show in February 2016. Minimalist approach,...",
    },
    {
      id: 3,
      title: "Anteposuerit litterarum formas.",
      image:
        "https://vela-kazan.myshopify.com/cdn/shop/articles/3_800x515.jpg?v=1511574539",
      author: "Mr Admin",
      date: "November 06, 2017",
      desc: "Diga, Koma and Torus are three kitchen utensils designed for Ommo, a new design-oriented brand introduced at the Ambiente show in February 2016. Minimalist approach,...",
    },
  ];

  return (
    <section className="bg-white py-20 border-t border-gray-100">
      
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-2">Our Blog Posts</h2>
        <p className="text-gray-500">
          Mirum est notare quam littera gothica quam nunc putamus parum claram!
        </p>
      </div>

     
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-white rounded-md overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
          >
            
            <div className="overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-[260px] object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

            
            <div className="p-6 space-y-3">
              <h3 className="text-xl font-semibold text-gray-800 hover:text-[#b47a38] transition">
                {post.title}
              </h3>

              <p className="text-sm text-gray-500">
                By{" "}
                <span className="text-[#b47a38] font-medium">
                  {post.author}
                </span>{" "}
                / {post.date}
              </p>

              <p className="text-gray-600 text-[15px] leading-relaxed">
                {post.desc}
              </p>

              <button className="border border-gray-400 px-6 py-2 mt-3 text-sm font-medium  hover:text-amber-400 hover:border-amber-400 transition">
                Read More
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
