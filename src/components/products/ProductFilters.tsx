'use client';

import { useState, useEffect } from 'react';
import { Category, Brand, ProductSearchParams } from '@/lib/types';
import { productApi } from '@/lib/api';
import Button from '@/components/ui/Button';
import { X, SlidersHorizontal } from 'lucide-react';

interface ProductFiltersProps {
  filters: ProductSearchParams;
  onFilterChange: (filters: ProductSearchParams) => void;
}

export default function ProductFilters({ filters, onFilterChange }: ProductFiltersProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [localFilters, setLocalFilters] = useState<ProductSearchParams>(filters);

  useEffect(() => {
    loadFilters();
  }, []);

  const loadFilters = async () => {
    try {
      const [categoriesRes, brandsRes] = await Promise.all([
        productApi.getAllCategories(),
        productApi.getAllBrands(),
      ]);

      if (categoriesRes.success && categoriesRes.data) {
        setCategories(categoriesRes.data);
      }
      if (brandsRes.success && brandsRes.data) {
        setBrands(brandsRes.data);
      }
    } catch (error) {
      console.error('Failed to load filters:', error);
    }
  };

  const handleFilterChange = (key: keyof ProductSearchParams, value: any) => {
    setLocalFilters((prev) => ({
      ...prev,
      [key]: value,
      page: 1, // Reset to page 1 when filters change
    }));
  };

  const applyFilters = () => {
    onFilterChange(localFilters);
    setIsOpen(false);
  };

  const clearFilters = () => {
    const clearedFilters: ProductSearchParams = {
      page: 1,
      pageSize: 24,
      sortBy: 'featured',
    };
    setLocalFilters(clearedFilters);
    onFilterChange(clearedFilters);
  };

  const activeFiltersCount = [
    localFilters.categoryId,
    localFilters.brandId,
    localFilters.minPrice,
    localFilters.maxPrice,
    localFilters.inStock,
  ].filter((f) => f !== undefined && f !== null).length;

  return (
    <div className="mb-6">
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden mb-4">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          variant="outline"
          className="w-full"
        >
          <SlidersHorizontal className="mr-2 h-4 w-4" />
          Filters
          {activeFiltersCount > 0 && (
            <span className="ml-2 bg-blue-600 text-white text-xs rounded-full px-2 py-0.5">
              {activeFiltersCount}
            </span>
          )}
        </Button>
      </div>

      {/* Filters Panel */}
      <div
        className={`bg-white rounded-lg shadow-md p-6 ${
          isOpen ? 'block' : 'hidden lg:block'
        }`}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
          {activeFiltersCount > 0 && (
            <button
              onClick={clearFilters}
              className="text-sm text-blue-600 hover:text-blue-700 flex items-center"
            >
              <X className="h-4 w-4 mr-1" />
              Clear All
            </button>
          )}
        </div>

        <div className="space-y-6">
          {/* Category Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            <select
              value={localFilters.categoryId || ''}
              onChange={(e) =>
                handleFilterChange(
                  'categoryId',
                  e.target.value ? Number(e.target.value) : undefined
                )
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Categories</option>
              {categories
                .filter((c) => !c.parentCategoryId)
                .map((category) => (
                  <optgroup key={category.categoryId} label={category.categoryName}>
                    <option value={category.categoryId}>{category.categoryName}</option>
                    {categories
                      .filter((sub) => sub.parentCategoryId === category.categoryId)
                      .map((subCategory) => (
                        <option key={subCategory.categoryId} value={subCategory.categoryId}>
                          &nbsp;&nbsp;{subCategory.categoryName}
                        </option>
                      ))}
                  </optgroup>
                ))}
            </select>
          </div>

          {/* Brand Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Brand
            </label>
            <select
              value={localFilters.brandId || ''}
              onChange={(e) =>
                handleFilterChange(
                  'brandId',
                  e.target.value ? Number(e.target.value) : undefined
                )
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Brands</option>
              {brands.map((brand) => (
                <option key={brand.brandId} value={brand.brandId}>
                  {brand.brandName}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Price Range (KES)
            </label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                placeholder="Min"
                value={localFilters.minPrice || ''}
                onChange={(e) =>
                  handleFilterChange(
                    'minPrice',
                    e.target.value ? Number(e.target.value) : undefined
                  )
                }
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="number"
                placeholder="Max"
                value={localFilters.maxPrice || ''}
                onChange={(e) =>
                  handleFilterChange(
                    'maxPrice',
                    e.target.value ? Number(e.target.value) : undefined
                  )
                }
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Stock Filter */}
          <div>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={localFilters.inStock || false}
                onChange={(e) => handleFilterChange('inStock', e.target.checked || undefined)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <span className="ml-2 text-sm text-gray-700">In Stock Only</span>
            </label>
          </div>

          {/* Apply Filters Button (Mobile) */}
          <div className="lg:hidden">
            <Button onClick={applyFilters} className="w-full">
              Apply Filters
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}