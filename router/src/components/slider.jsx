export default function HeroSection() {
  return (
    <section className="relative bg-background text-left py-10 overflow-hidden">
      
      <img
        src="https://vela-kazan.myshopify.com/cdn/shop/files/h1-slide3.jpg?v=1691976328"
        alt="High Beam by Tom Chung"
        className="absolute inset-0 w-full h-full object-cover object-center z-0"
      />

      
      <div className="absolute inset-0 bg-white/0 z-[1]" />

      <div className="relative z-[2] max-w-7xl mx-auto flex flex-col justify-center min-h-[70vh] px-6 md:px-12">
        <div className="space-y-6 text-left max-w-lg">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-black">
            High Beam <br /> by Tom Chung
          </h2>
          <p className="text-gray-700 text-lg max-w-md">
            High Beam is an adjustable desk or shelf light that offers a wide
            variety of lighting possibilities.
          </p>
          <button className="border border-black text-black px-8 py-3 uppercase font-semibold text-sm hover:bg-black hover:text-white transition-colors">
            Discover Now
          </button>
        </div>
      </div>

     
      <div className="relative z-[2] flex justify-center mt-10 space-x-3">
        <span className="w-3 h-3 rounded-full bg-black/30"></span>
        <span className="w-3 h-3 rounded-full bg-black/30"></span>
        <span className="w-3 h-3 rounded-full border-2 border-[#c68b38]"></span>
      </div>
    </section>
  );
}
