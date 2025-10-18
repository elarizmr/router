import { Heart, Search } from "lucide-react";

export default function Products() {
  const products = [
    {
      id: 1,
      name: "Sacrificial Chair Design",
      image1:
        "https://vela-kazan.myshopify.com/cdn/shop/products/1_c14253f1-8cb5-4a88-921b-d3dbaffaaafa_788x1000.jpg?v=1601694960",
      image2:
        "https://vela-kazan.myshopify.com/cdn/shop/products/1-1_788x1000.jpg?v=1601694960",
      price: 170.00,
      oldPrice: null,
      sale: "",
      colors: ["#000000", "#00b6b4", "#add8e6", "#ffeb3b"],
    },
    {
      id: 2,
      name: "Sacrificial Chair Design",
      image1:
        "https://vela-kazan.myshopify.com/cdn/shop/products/5_700x900.jpg?v=1509980327",
      image2:
        "https://vela-kazan.myshopify.com/cdn/shop/products/5_700x900.jpg?v=1509980327",
      price: 145.00,
      oldPrice: 999.00,
      sale: "-85%",
      colors: [],
    },
    {
      id: 3,
      name: "Sacrificial Chair Design",
      image1:
        "https://vela-kazan.myshopify.com/cdn/shop/products/9_700x900.jpg?v=1509980323",
      image2:
        "https://vela-kazan.myshopify.com/cdn/shop/products/25_14925dcf-253e-4ad6-bece-ba55411af4e1_700x892.jpg?v=1617528878",
      price: 100.00,
      oldPrice: 180.00,
      sale: "-44%",
      colors: ["#b71c1c", "#ffffff", "#000000"],
    },
    {
      id: 4,
      name: "Sacrificial Chair Design",
      image1:
        "https://vela-kazan.myshopify.com/cdn/shop/products/11_700x900.jpg?v=1617528878",
      image2:
        "https://vela-kazan.myshopify.com/cdn/shop/products/25_14925dcf-253e-4ad6-bece-ba55411af4e1_700x892.jpg?v=1617528878",
      price: 170.00,
      oldPrice: 200.00,
      sale: "-15%",
      colors: [],
    },
  ];

  return (
    <section className="bg-white py-20 border-t border-gray-200">
      <div className="max-w-7xl mx-auto text-center mb-12 px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">
          Sale Off
        </h2>
        <p className="text-gray-500 max-w-xl mx-auto">
         Mirum est notare quam littera gothica quam nunc putamus parum claram!
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-6">
        {products.map((item) => (
          <div
            key={item.id}
            className="group bg-gray-50 rounded-md overflow-hidden relative shadow-sm hover:shadow-md transition-all duration-300"
          >
           
            {item.sale && (
              <span className="absolute top-3 left-3 bg-[#b47a38] text-white text-[12px] px-2 py-[2px] rounded-sm font-semibold z-10">
                {item.sale}
              </span>
            )}

           
            <div className="relative overflow-hidden">
             
              <img
                src={item.image1}
                alt={item.name}
                className="w-full h-[280px] object-cover transition-opacity duration-500 group-hover:opacity-0"
              />
             
              <img
                src={item.image2}
                alt={item.name}
                className="absolute inset-0 w-full h-[280px] object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />

            
              <div className="absolute bottom-3 right-3 flex flex-row gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <button className="w-9 h-9 flex items-center justify-center bg-white rounded-full shadow hover:bg-gray-100 transition">
                  <Heart size={16} strokeWidth={1.8} />
                </button>
                <button className="w-9 h-9 flex items-center justify-center bg-white rounded-full shadow hover:bg-gray-100 transition">
                  <Search size={16} strokeWidth={1.8} />
                </button>
              </div>
            </div>

          
            <div className="text-center mt-4 space-y-2 pb-6">
              <h3 className="font-medium text-gray-800">{item.name}</h3>

              
              {item.colors.length > 0 && (
                <div className="flex justify-center gap-2 mt-2">
                  {item.colors.map((color, index) => (
                    <span
                      key={index}
                      className="w-4 h-4 rounded-full border border-gray-300"
                      style={{ backgroundColor: color }}
                    ></span>
                  ))}
                </div>
              )}

            
              <div className="text-[15px] font-semibold">
                <span className="text-gray-900">${item.price.toFixed(2)}</span>{" "}
                {item.oldPrice && (
                  <span className="text-gray-400 line-through">
                    ${item.oldPrice.toFixed(2)}
                  </span>
                )}
              </div>

              
              <p className="text-[14px] font-medium text-gray-500 opacity-0 group-hover:opacity-100 transition">
                + Add To Cart
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
