import React from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
  selectedGender: string | null;
  onGenderChange: (gender: string | null) => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  selectedCategory,
  onCategoryChange,
  selectedGender,
  onGenderChange
}) => {
  const genders = ['men', 'women', 'unisex'];

  return (
    <div className="space-y-6 p-4 bg-card rounded-lg border">
      {/* Gender Filter */}
      <div>
        <h3 className="font-medium mb-3">Gender</h3>
        <div className="flex flex-wrap gap-2">
          <Button
            variant={selectedGender === null ? "default" : "outline"}
            size="sm"
            onClick={() => onGenderChange(null)}
            className="capitalize"
          >
            All
          </Button>
          {genders.map((gender) => (
            <Button
              key={gender}
              variant={selectedGender === gender ? "default" : "outline"}
              size="sm"
              onClick={() => onGenderChange(gender)}
              className="capitalize"
            >
              {gender}
            </Button>
          ))}
        </div>
      </div>

      {/* Category Filter */}
      <div>
        <h3 className="font-medium mb-3">Categories</h3>
        <div className="flex flex-wrap gap-2">
          <Button
            variant={selectedCategory === null ? "default" : "outline"}
            size="sm"
            onClick={() => onCategoryChange(null)}
          >
            All Categories
          </Button>
          {categories.map((category) => (
            <motion.div
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => onCategoryChange(category)}
                className="capitalize"
              >
                {category}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Active Filters */}
      {(selectedCategory || selectedGender) && (
        <div>
          <h4 className="text-sm font-medium mb-2">Active Filters:</h4>
          <div className="flex flex-wrap gap-2">
            {selectedGender && (
              <Badge variant="secondary" className="capitalize">
                {selectedGender}
                <button
                  onClick={() => onGenderChange(null)}
                  className="ml-1 hover:text-destructive"
                >
                  ×
                </button>
              </Badge>
            )}
            {selectedCategory && (
              <Badge variant="secondary" className="capitalize">
                {selectedCategory}
                <button
                  onClick={() => onCategoryChange(null)}
                  className="ml-1 hover:text-destructive"
                >
                  ×
                </button>
              </Badge>
            )}
          </div>
        </div>
      )}
    </div>
  );
};