import React from 'react';
import { Link } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteProduct } from '../api/productService'; 

const ProductItem = ({ product }) => {
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
    onError: (error) => {
      alert(`Error deleting product: ${error.message}`); 
    },
  });

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${product.name}"?`)) {
      deleteMutation.mutate(product.id);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100">
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-900 mb-2 truncate">
          {product.name}
        </h3>
        <p className="text-2xl font-extrabold text-indigo-600 mb-3">
          ${product.price ? product.price.toFixed(2) : 'N/A'}
        </p>
        
        <div className="mt-4 flex space-x-3">
          <Link
            to={`/products/edit/${product.id}`}
            className="flex-1 text-center py-2 px-4 rounded-lg text-sm font-semibold text-white bg-blue-500 hover:bg-blue-600 transition"
          >
            Edit
          </Link>

          <button
            onClick={handleDelete}
            disabled={deleteMutation.isLoading}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-semibold text-white transition ${
              deleteMutation.isLoading
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-red-500 hover:bg-red-600'
            }`}
          >
            {deleteMutation.isLoading ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductItem;