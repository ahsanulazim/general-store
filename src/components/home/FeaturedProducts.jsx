import { useContext } from "react"
import ProductCard from "../../ui/ProductCard"
import { ProductProvider } from "../../context/ProductContext"

const FeaturedProducts = () => {

    const { products } = useContext(ProductProvider)

    return (
        <section className="p-5 lg:p-10">
            <h2 className="text-2xl font-bold text-center text-success">Featured Products</h2>
            <p className="text-center">Discover our most popular and highly-rated products</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-5 mt-5">
                {products.length === 0 ? <p>Loading...</p> : products.map(product => <ProductCard key={product.id} product={product} />)}
            </div>
        </section>
    )
}

export default FeaturedProducts