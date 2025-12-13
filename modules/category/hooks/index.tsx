"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { getParentCategoriesForDropDown } from "@/modules/category/actions";
import {
  buildCategoryTree,
  CategoryNode,
  FlatCategory,
} from "../components/CategoryDropdown";

type CategoryContextType = {
  categories: CategoryNode[];
  loading: boolean;
  refreshCategories: () => Promise<void>;
};

const CategoryContext = createContext<CategoryContextType | undefined>(
  undefined
);

interface CategoryProviderProps {
  children: React.ReactNode;
}

export function CategoryProvider({ children }: CategoryProviderProps) {
  const [categories, setCategories] = useState<CategoryNode[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshCategories = async () => {
    try {
      const data = await getParentCategoriesForDropDown();
      setCategories(buildCategoryTree(data));
    } catch (error) {
      console.error("Failed to fetch categories:", error);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshCategories();
  }, []);

  return (
    <CategoryContext.Provider
      value={{ categories, refreshCategories, loading }}
    >
      {children}
    </CategoryContext.Provider>
  );
}

export const useCategories = () => {
  const context = useContext(CategoryContext);
  if (context === undefined) {
    throw new Error("useCategories must be used within a CategoryProvider");
  }
  return context;
};
