import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Heart } from 'lucide-react';
import { ProductListItem } from '@/lib/types';
import { formatPrice, getPlaceholderImage } from '@/lib/utils';
import Button from '@/components/ui/Button';

interface ProductCardProps {
  product: ProductListItem;
  onAddToCart?: (product: ProductListItem) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const [isFavorited, setIsFavorited] = React.useState(false);

  return (
    <Link href={`/products/${product.slug}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full flex flex-col cursor-pointer">
        {/* Image Container */}
        <div className="relative w-full h-48 bg-gray-100 overflow-hidden group">
          <Image
            src={product.primaryImageUrl || getPlaceholderImage()}
            alt={product.productName}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* Stock Badge */}
          <div className="absolute top-3 right-3">
            <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${
              product.stockStatus.toLowerCase() === 'in stock'
                ? 'bg-green-100 text-green-800'
                : product.stockStatus.toLowerCase() === 'low stock'
                ? 'bg-yellow-100 text-yellow-800'
                : 'bg-red-100 text-red-800'
            }`}>
              {product.stockStatus}
            </span>
          </div>

          {/* Featured Badge */}
          {product.isFeatured && (
            <div className="absolute top-3 left-3">
              <span className="inline-block bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                Featured
              </span>
            </div>
          )}

          {/* Favorite Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              setIsFavorited(!isFavorited);
            }}
            className="absolute bottom-3 right-3 bg-white rounded-full p-2 shadow-md hover:shadow-lg transition-all opacity-0 group-hover:opacity-100"
          >
            <Heart
              className={`h-5 w-5 ${
                isFavorited
                  ? 'fill-red-500 text-red-500'
                  : 'text-gray-600 hover:text-red-500'
              }`}
            />
          </button>
        </div>

        {/* Content Container */}
        <div className="p-4 flex-1 flex flex-col">
          {/* Brand */}
          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
            {product.brandName}
          </p>

          {/* Product Name */}
          <h3 className="text-sm font-semibold text-gray-900 mb-2 line-clamp-2 hover:text-blue-600">
            {product.productName}
          </h3>

          {/* Category */}
          <p className="text-xs text-gray-600 mb-3">
            {product.categoryName}
          </p>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Price */}
          <div className="mb-4">
            <p className="text-lg font-bold text-gray-900">
              {formatPrice(product.price)}
            </p>
          </div>

          {/* Add to Cart Button */}
          <Button
            onClick={(e) => {
              e.preventDefault();
              onAddToCart?.(product);
            }}
            size="sm"
            className="w-full"
            disabled={product.stockStatus.toLowerCase() === 'out of stock'}
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            Add to Cart
          </Button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;