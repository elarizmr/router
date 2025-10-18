import Header from "./components/layout/header/index";
import Slider from "./components/slider";
import Banners from "./components/banner";
import Products from "./components/products";
import FeaturedProducts from "./components/FeaturedProducts";
import Products2 from "./components/products2";
import Brands from "./components/brands";
import Posts from "./components/posts";
import SubscribeSection from "./components/sub";
import Footer from "./components/layout/footer";
import ScrollButton from "./components/scroll";
import { BrowserRouter } from "react-router-dom";




function App() {
  return (
    <BrowserRouter>
      <div>
        <Header />
        <Slider />
        <Banners />
        <Products/>
        <FeaturedProducts />
        <Products2 />
        <Brands />
        <Posts />
        <SubscribeSection />
        <Footer />
        <ScrollButton />
      </div>
    </BrowserRouter>
  );
}

export default App;

