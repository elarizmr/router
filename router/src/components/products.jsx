import { useState } from "react";
import { Heart, Search, X } from "lucide-react";

export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    {
      id: 1,
      name: "Plastic Dining Armchair",
      image1:
        "https://cdn.shopify.com/s/files/1/1573/5553/files/product-14-11.jpg?v=1691546137",
      image2:
        "https://vela-kazan.myshopify.com/cdn/shop/files/product-14-13_788x1013.jpg?v=1691546137",
      price: 120.0,
      oldPrice: 200.0,
      sale: "-40%",
      colors: ["#000000", "#00b6b4", "#add8e6", "#ffeb3b"],
    },
    {
      id: 2,
      name: "Sacrificial Chair Design",
      image1:
        "https://vela-kazan.myshopify.com/cdn/shop/products/14_788x1000.jpg?v=1601694510",
      image2:
        "https://cdn.shopify.com/s/files/1/1573/5553/products/14-1.jpg?v=1601694510",
      price: 150.0,
      oldPrice: 180.0,
      sale: "-16%",
      colors: [],
    },
    {
      id: 3,
      name: "Modern Armchair",
      image1:
        "https://vela-kazan.myshopify.com/cdn/shop/products/1_c14253f1-8cb5-4a88-921b-d3dbaffaaafa_788x1000.jpg?v=1601694960",
      image2:
        "https://vela-kazan.myshopify.com/cdn/shop/products/1-1_788x1000.jpg?v=1601694960",
      price: 170.0,
      oldPrice: null,
      sale: "",
      colors: ["#b71c1c", "#ffffff", "#000000"],
    },
    {
      id: 4,
      name: "Classic Wood Chair",
      image1:
        "https://vela-kazan.myshopify.com/cdn/shop/products/16_700x892.jpg?v=1509980861",
      image2:
        "https://vela-kazan.myshopify.com/cdn/shop/products/12_700x900.jpg?v=1509980861",
      price: 150.0,
      oldPrice: 180.0,
      sale: "-16%",
      colors: [],
    },
    {
      id: 5,
      name: "Sacrificial Chair Design",
      image1:
        "https://vela-kazan.myshopify.com/cdn/shop/products/11_700x900.jpg?v=1617528878",
      image2:
        "https://vela-kazan.myshopify.com/cdn/shop/products/25_14925dcf-253e-4ad6-bece-ba55411af4e1_700x892.jpg?v=1617528878",
      price: 170.0,
      oldPrice: 200.0,
      sale: "-15%",
      colors: [],
    },
    {
      id: 6,
      name: "Sacrificial Chair Design",
      image1:
        "https://vela-kazan.myshopify.com/cdn/shop/products/9_700x900.jpg?v=1509980323",
      image2:
        "https://vela-kazan.myshopify.com/cdn/shop/products/25_14925dcf-253e-4ad6-bece-ba55411af4e1_700x892.jpg?v=1617528878",
      price: 100.0,
      oldPrice: 180.0,
      sale: "-44%",
      colors: ["#000000", "#bdbdbd"],
    },
    {
      id: 7,
      name: "Sacrificial Lamp Design",
      image1:
        "https://vela-kazan.myshopify.com/cdn/shop/products/4_700x900.jpg?v=1509980328",
      image2:
        "https://vela-kazan.myshopify.com/cdn/shop/products/9_d9a89bd5-61ac-4547-b397-bcea7a9b4917_700x892.jpg?v=1509981236",
      price: 140.0,
      oldPrice: null,
      sale: "",
      colors: ["#000000", "#ffeb3b", "#ffffff"],
    },
    {
      id: 8,
      name: "Backpack Limited Edition",
      image1:
        "https://vela-kazan.myshopify.com/cdn/shop/products/1_700x900.jpg?v=1509980332",
      image2:
        "https://vela-kazan.myshopify.com/cdn/shop/products/3_700x900.jpg?v=1509980332",
      price: 130.0,
      oldPrice: null,
      sale: "OUT OF STOCK",
      outOfStock: true,
      colors: ["#000000", "#0000ff", "#bdbdbd"],
    },
  ];

  return (
    <section className="bg-white py-20 border-t border-gray-200">
      <div className="max-w-7xl mx-auto text-center mb-12 px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">
          Trending Products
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
              <span
                className={`absolute top-25 ${
                  item.outOfStock ? "right-6" : "left-3"
                } ${
                  item.outOfStock
                    ? "bg-yellow-400 text-black rotate-90 origin-top-right"
                    : "bg-[#b47a38] text-white"
                } text-[12px] px-2 py-[2px] z-10`}
              >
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
                <button
                  onClick={() => setSelectedProduct(item)}
                  className="w-9 h-9 flex items-center justify-center bg-white rounded-full shadow hover:bg-gray-100 transition"
                >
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

     
      <div className="flex justify-center mt-12">
        <button className="px-15 py-6 border border-gray-400 text-gray-900 font-semibold text-sm uppercase tracking-wide hover:text-amber-500 hover:border-amber-500 transition-all">
          Load More
        </button>
      </div>

      
      {selectedProduct && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div className="bg-white w-full max-w-5xl rounded-md shadow-lg relative flex flex-col md:flex-row overflow-hidden">
      
      <button
        onClick={() => setSelectedProduct(null)}
        className="absolute top-4 right-4 text-gray-500 hover:text-black z-50"
      >
        <X size={22} />
      </button>

     
      <div className="w-full md:w-1/2 bg-gray-100 flex items-center justify-center group relative overflow-hidden">
        <img
          src={selectedProduct.image2 || selectedProduct.image1}
          alt={selectedProduct.name}
          className="w-full h-[600px] object-contain p-1 transition-transform duration-900 ease-in-out group-hover:scale-400 cursor-zoom-in"
        />
      </div>

      
      <div className="w-full md:w-1/2 p-8 space-y-5">
        <h2 className="text-2xl font-semibold">{selectedProduct.name}</h2>

        
        <div className="flex items-center gap-3">
          <span className="text-xl font-bold">${selectedProduct.price}</span>
          {selectedProduct.oldPrice && (
            <span className="text-gray-400 line-through text-lg">
              ${selectedProduct.oldPrice}
            </span>
          )}
        </div>

        <p>
          <span className="font-medium">Availability:</span>{" "}
          <span className="text-green-600">In stock</span>
        </p>

        <p className="text-gray-500 text-sm leading-relaxed">
          High-quality modern chair with a minimalist design.  
          Perfect for your living room or workspace.
        </p>

        
        {selectedProduct.colors.length > 0 && (
          <div>
            <p className="font-medium mb-2">Color</p>
            <div className="flex gap-2">
              {selectedProduct.colors.map((color, i) => (
                <span
                  key={i}
                  className="w-6 h-6 rounded-full border border-gray-300 cursor-pointer"
                  style={{ backgroundColor: color }}
                ></span>
              ))}
            </div>
          </div>
        )}

        
        <div className="flex items-center gap-3 mt-4">
          <div className="flex border border-gray-300 rounded-md overflow-hidden">
            <button
              onClick={() =>
                setSelectedProduct({
                  ...selectedProduct,
                  quantity: Math.max((selectedProduct.quantity || 1) - 1, 1),
                })
              }
              className="px-4 py-2 text-gray-600 hover:bg-gray-100"
            >
              −
            </button>
            <div className="px-5 py-2 border-l border-r border-gray-300">
              {selectedProduct.quantity || 1}
            </div>
            <button
              onClick={() =>
                setSelectedProduct({
                  ...selectedProduct,
                  quantity: (selectedProduct.quantity || 1) + 1,
                })
              }
              className="px-4 py-2 text-gray-600 hover:bg-gray-100"
            >
              +
            </button>
          </div>

          <button className="flex-1 bg-black text-white py-3 uppercase font-medium hover:bg-gray-800 transition">
            Add To Cart
          </button>
        </div>

        
        <div className="space-y-1 text-sm">
          <p>
            <span className="font-medium">Product type:</span> Chair
          </p>
          <p>
            <span className="font-medium">Brand:</span> Sundays
          </p>
        </div>
      </div>
    </div>
  </div>
)}

    </section>
  );
}
