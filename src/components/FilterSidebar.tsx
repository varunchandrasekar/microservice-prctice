import { FilterState } from '@/types';
import { categories, brands } from '@/data/products';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Star, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface FilterSidebarProps {
  filters: Partial<FilterState>;
  onChange: (filters: Partial<FilterState>) => void;
  className?: string;
}

const FilterSidebar = ({ filters, onChange, className = '' }: FilterSidebarProps) => {
  const update = (patch: Partial<FilterState>) => onChange({ ...filters, ...patch });

  return (
    <aside className={`space-y-6 ${className}`}>
      <div className="flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-wider text-foreground">
        <SlidersHorizontal className="h-4 w-4" />
        Filters
      </div>

      {/* Category */}
      <div>
        <Label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Category
        </Label>
        <Select value={filters.category || 'All'} onValueChange={v => update({ category: v })}>
          <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Categories</SelectItem>
            {categories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {/* Brand */}
      <div>
        <Label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Brand
        </Label>
        <Select value={filters.brand || 'All'} onValueChange={v => update({ brand: v })}>
          <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Brands</SelectItem>
            {brands.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {/* Price */}
      <div>
        <Label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Price Range
        </Label>
        <Slider
          min={0}
          max={800}
          step={10}
          value={filters.priceRange || [0, 800]}
          onValueChange={v => update({ priceRange: v as [number, number] })}
          className="mt-3"
        />
        <div className="mt-1 flex justify-between text-xs text-muted-foreground">
          <span>${(filters.priceRange?.[0] ?? 0)}</span>
          <span>${(filters.priceRange?.[1] ?? 800)}</span>
        </div>
      </div>

      {/* Rating */}
      <div>
        <Label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Min. Rating
        </Label>
        <div className="space-y-1">
          {[4, 3, 2, 1].map(r => (
            <button
              key={r}
              onClick={() => update({ rating: filters.rating === r ? 0 : r })}
              className={`flex w-full items-center gap-1 rounded-md px-2 py-1 text-sm transition-colors ${
                filters.rating === r ? 'bg-primary/10 text-primary' : 'hover:bg-muted'
              }`}
            >
              {[1, 2, 3, 4, 5].map(s => (
                <Star key={s} className={`h-3.5 w-3.5 ${s <= r ? 'fill-star text-star' : 'text-muted'}`} />
              ))}
              <span className="ml-1 text-xs text-muted-foreground">& up</span>
            </button>
          ))}
        </div>
      </div>

      {/* In Stock */}
      <div className="flex items-center gap-2">
        <Checkbox
          id="instock"
          checked={filters.inStock || false}
          onCheckedChange={v => update({ inStock: !!v })}
        />
        <Label htmlFor="instock" className="text-sm cursor-pointer">In Stock Only</Label>
      </div>

      {/* Sort */}
      <div>
        <Label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Sort By
        </Label>
        <Select value={filters.sortBy || 'relevance'} onValueChange={v => update({ sortBy: v as FilterState['sortBy'] })}>
          <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="relevance">Relevance</SelectItem>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
            <SelectItem value="rating">Top Rated</SelectItem>
            <SelectItem value="newest">Most Popular</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button variant="outline" size="sm" className="w-full" onClick={() => onChange({})}>
        Clear All Filters
      </Button>
    </aside>
  );
};

export default FilterSidebar;
