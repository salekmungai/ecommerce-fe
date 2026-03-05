export interface User {
  userId: number;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  emailVerified: boolean;
  createdAt: string;
}

export interface LoginRequest {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
}

export interface LoginResponse {
  token: string;
  expiresAt: string;
  user: User;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  errors?: string[];
}

export interface UpdateProfileRequest {
  firstName: string;
  lastName: string;
  phoneNumber?: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

// Product Types
export interface Product {
  productId: number;
  sku: string;
  productName: string;
  slug: string;
  description?: string;
  price: number;
  stockQuantity: number;
  stockStatus: string;
  isFeatured: boolean;
  warrantyMonths: number;
  category: Category;
  brand: Brand;
  primaryImageUrl?: string;
  images: ProductImage[];
  specifications: ProductSpecification[];
}

export interface ProductListItem {
  productId: number;
  productName: string;
  slug: string;
  price: number;
  stockStatus: string;
  isFeatured: boolean;
  brandName: string;
  categoryName: string;
  primaryImageUrl?: string;
}

export interface Category {
  categoryId: number;
  categoryName: string;
  slug: string;
  parentCategoryId?: number;
  parentCategoryName?: string;
}

export interface Brand {
  brandId: number;
  brandName: string;
  slug: string;
  logoUrl?: string;
}

export interface ProductImage {
  imageId: number;
  imageUrl: string;
  isPrimary: boolean;
  altText?: string;
}

export interface ProductSpecification {
  specKey: string;
  specValue: string;
}

export interface ProductSearchParams {
  searchTerm?: string;
  categoryId?: number;
  brandId?: number;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  isFeatured?: boolean;
  sortBy?: 'featured' | 'price_asc' | 'price_desc' | 'name' | 'newest';
  page?: number;
  pageSize?: number;
}

export interface PaginatedResult<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}
