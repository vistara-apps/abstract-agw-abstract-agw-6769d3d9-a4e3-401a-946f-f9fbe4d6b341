'use client';

interface Filters {
  category: string;
  priceRange: string;
  sortBy: string;
}

interface FilterSystemProps {
  filters: Filters;
  onFilterChange: (filters: Filters) => void;
}

export function FilterSystem({ filters, onFilterChange }: FilterSystemProps) {
  const categories = ['all', 'art', 'photography', 'gaming', 'music', 'collectibles'];
  const priceRanges = ['all', '0-1', '1-5', '5-10', '10+'];
  const sortOptions = ['recent', 'price-low', 'price-high', 'popular'];

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
      <h3 className="text-xl font-bold text-white mb-6">Filters</h3>
      
      <div className="mb-6">
        <label className="block text-gray-400 text-sm font-medium mb-3">Category</label>
        <div className="space-y-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onFilterChange({ ...filters, category })}
              className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                filters.category === category
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-gray-400 text-sm font-medium mb-3">Price Range (ETH)</label>
        <div className="space-y-2">
          {priceRanges.map((range) => (
            <button
              key={range}
              onClick={() => onFilterChange({ ...filters, priceRange: range })}
              className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                filters.priceRange === range
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {range === 'all' ? 'All Prices' : range}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-gray-400 text-sm font-medium mb-3">Sort By</label>
        <select
          value={filters.sortBy}
          onChange={(e) => onFilterChange({ ...filters, sortBy: e.target.value })}
          className="w-full bg-gray-800 text-white border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
        >
          {sortOptions.map((option) => (
            <option key={option} value={option}>
              {option === 'recent' && 'Recently Listed'}
              {option === 'price-low' && 'Price: Low to High'}
              {option === 'price-high' && 'Price: High to Low'}
              {option === 'popular' && 'Most Popular'}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
