import React from "react";
import Grid from "../grid/Grid";
import ProductCard19 from "@component/product-cards/ProductCard19";

interface ProductCard1ListProps {
    title: {
        product_list: any[];
    };
}

const ProductCard1List: React.FC<ProductCard1ListProps> = ({ title }) => {
    const products = title?.product_list || [];

    return (
        <div>
            {products.length === 0 ? (
                <div style={{ textAlign: "center", marginTop: "20px" }}>
                    <h3>No products found</h3>
                </div>
            ) : (
                <Grid container spacing={6}>
                    {products.map((item, ind) => (
                        <Grid item lg={3} sm={6} xs={12} key={ind}>
                            <ProductCard19 {...item} />
                        </Grid>
                    ))}
                </Grid>
            )}
        </div>
    );
};

export default ProductCard1List;
