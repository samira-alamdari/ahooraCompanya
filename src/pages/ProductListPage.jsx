import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/productService'; 
import ProductItem from '../components/ProductItem'; 

const ProductListPage = () => {
  const { data: products, isLoading, isError, error } = useQuery({
    queryKey: ['products'], 
    queryFn: getProducts,    
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-64px)]">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
        <p className="ml-4 text-lg text-blue-600">Loading Products...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-8 text-center bg-red-100 text-red-700 rounded-lg m-8">
        <h2 className="text-xl font-bold mb-2">Error Fetching Data</h2>
        <p>{error.message}</p>
        <p className="mt-2 text-sm">Please ensure your JSON Server is running on http://localhost:3000.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
      <div className="flex justify-between items-center mb-6 border-b pb-3">
        <h1 className="text-3xl font-extrabold text-gray-900">
          Product Management Panel
        </h1>
        <Link 
          to="/products/add" 
          className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-150 ease-in-out transform hover:scale-[1.02]"
        >
          + Add New Product
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products && products.length > 0 ? (
          products.map((product) => (
            <ProductItem key={product.id} product={product} />
          ))
        ) : (
          <div className="col-span-full text-center p-10 bg-gray-50 rounded-xl border border-dashed text-gray-500">
            No products found. Add your first product!
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductListPage;