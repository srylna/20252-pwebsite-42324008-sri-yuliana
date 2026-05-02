import Header from "./components/header";
import Hero from "./components/hero";
import Category from "./components/category";
import Products from "./components/products";
import Package from "./components/package";
import Content from "./components/content";
import Expediency from "./components/expediency";
import Testimonial from "./components/testimonial";
import Newsletter from "./components/newsletter";
import Footer from "./components/footer";

const InwoodLanding = () => {
    return (
        <div className="flex flex-col justify-center text-center">
            <Header />
            <Hero />
            <Category />
            <Products />
            <Package />
            <Content />
            <Expediency />
            <Testimonial />
            <Newsletter />
            <Footer />
        </div>
    );
};

export default InwoodLanding;