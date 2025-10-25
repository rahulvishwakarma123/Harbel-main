// import React, { useState, useEffect } from "react";
// import ProductCard from "../components/ProductCard";
// import { Grid, Container, Typography } from "@mui/material";
// import { getAllProducts } from "../../api/user.api";
// import PageLoader from "../../Component/PageLoader";

// const Product12 = () => {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const getAllProductsList = async () => {
//     try {
//       setLoading(true);
//       const response = await getAllProducts();
//       if (response?.data) {
//         setProducts(response?.data?.data);
//       }
//     } catch (error) {
//       console.error("Error fetching products:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     getAllProductsList();
//   }, []);

//   return (
//     <Container backgroundColor="#EFECE7">
//       {loading && <PageLoader />}
//       <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ my: 4, fontWeight: 'bold', }}>
//         <h1 className="font-serif text-4xl font-bold mb-4">Our Products</h1>
//         <p className="font-serif text-xl  mb-20">Our products are made from 100% natural herbs, offering safe, gentle, and effective solutions for everyday wellness without any side effects. Experience the power of nature in every drop.</p>
//       </Typography>
//       <Grid container spacing={6}>
//         {products.map((product) => (
//           <Grid item key={product.id} xs={12} sm={8} md={6}>
//             <ProductCard product={product} />
//           </Grid>
//         ))}
//       </Grid>
//     </Container>
//   );
// };

// export default Product12;


import React from "react";
import { products } from "../data/productData";
import ProductCard from "../components/ProductCard";
import { Grid, Container, Typography } from "@mui/material";

const Product12 = () => {
  return (
    <Container sx={{ backgroundColor: "#EFECE7" }}>
      <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ my: 4, fontWeight: 'bold', fontFamily: 'serif', fontSize: '2.25rem', marginBottom: '1rem' }}>
        Our Products
      </Typography>
      <Typography variant="body1" align="center" sx={{ mb: 10, fontFamily: 'serif', fontSize: '1.25rem' }}>
        Our products are made from 100% natural herbs, offering safe, gentle, and effective solutions for everyday wellness without any side effects. Experience the power of nature in every drop.
      </Typography>
      <Grid container spacing={6}>
        {products.map((product) => (
          <Grid item key={product.id} xs={12} sm={8} md={6}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Product12;
