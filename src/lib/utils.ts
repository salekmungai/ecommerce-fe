export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

export const getStockStatusColor = (status: string): string => {
  switch (status.toLowerCase()) {
    case 'in stock':
      return 'text-green-600 bg-green-50';
    case 'low stock':
      return 'text-yellow-600 bg-yellow-50';
    case 'out of stock':
      return 'text-red-600 bg-red-50';
    default:
      return 'text-gray-600 bg-gray-50';
  }
};

export const generateProductUrl = (slug: string): string => {
  return `/products/${slug}`;
};

export const getPlaceholderImage = (): string => {
  return 'https://via.placeholder.com/400x400/E5E7EB/6B7280?text=No+Image';
};