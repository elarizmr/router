export default function SubscribeSection() {
  return (
    <section className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-3xl mx-auto text-center px-6">
        
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Get Discount Info</h2>
        <p className="text-gray-500 mb-10 leading-relaxed">
          Subscribe to the Outstock mailing list to receive updates on new arrivals,
          special offers and other discount information.
        </p>

        
        <form className="flex flex-col items-center justify-center gap-4">
          <input
            type="email"
            placeholder="Enter your email..."
            className="w-full border-b border-gray-200 focus:border-gray-200 focus:outline-none py-2 text-center text-gray-600 placeholder-gray-400 transition"
            required
          />
          <button
            type="submit"
            className="px-15 py-6 border border-gray-800 text-gray-800 font-semibold  text-sm uppercase hover:border-amber-400 hover:text-amber-400 transition"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
