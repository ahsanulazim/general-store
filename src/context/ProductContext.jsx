import { createContext, useEffect, useState } from "react"

export const ProductProvider = createContext()

const ProductContext = ({ children }) => {

    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch("https://fakestoreapi.com/products");
                const data = await res.json();
                setProducts(data);
            } catch (error) {
                console.error("Error fetching products:", error);
            }
        };

        fetchProducts();

    }, [])

    const data = {
        products
    }

    return (
        <ProductProvider value={data}>
            {children}
        </ProductProvider>
    )
}

export default ProductContext