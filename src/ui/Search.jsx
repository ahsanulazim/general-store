import { useContext, useState } from "react"
import { ProductProvider } from "../context/ProductContext";
import { Link } from "react-router";

const Search = ({ className }) => {
    const { products } = useContext(ProductProvider)
    const [searchTerm, setSearchTerm] = useState("");

    const filteredProducts = products.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase())
    );


    return (
        <div className={`relative ${className ? className : ""}`}>
            <label className="input w-full" data-theme="light">
                <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <g
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        strokeWidth="2.5"
                        fill="none"
                        stroke="currentColor"
                    >
                        <circle cx="11" cy="11" r="8"></circle>
                        <path d="m21 21-4.3-4.3"></path>
                    </g>
                </svg>
                <input type="search" value={searchTerm} placeholder="Search" onChange={(e) => setSearchTerm(e.target.value)} />
            </label>
            {searchTerm && filteredProducts.length > 0 && (
                <ul className="menu bg-base-200 rounded-box w-full absolute" data-theme="light">
                    {filteredProducts.map(product => (
                        <li key={product.id}>
                            <Link to={`#`}>{product.title}</Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default Search