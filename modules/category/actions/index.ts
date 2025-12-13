"use server";

import { db } from "@/lib/prisma";
import { currentUser } from "@/modules/auth/actions";
import { slugify } from "@/lib/utils";
import { revalidatePath } from "next/cache";

export async function createCategory({
  name,
  levelType,
  parentRelationIds,
}: {
  name: string;
  levelType: "top" | "sub";
  parentRelationIds: string[];
}) {
  const user = await currentUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  const slug = slugify(name);

  const existingCategory = await db.category.findUnique({
    where: { slug },
  });

  if (existingCategory) {
    throw new Error("Category with this name already exists");
  }

  // Create category once
  const category = await db.category.create({
    data: {
      name,
      slug,
    },
  });

  // Top-level category → no relations
  if (levelType === "top") {
    revalidatePath("/admin/category-creation");

    return category;
  }

  const relations = await db.categoryRelation.findMany({
    where: { id: { in: parentRelationIds } },
  });

  if (relations.length === 0) {
    const topParents = await db.category.findMany({
      where: { id: { in: parentRelationIds } },
    });

    await db.categoryRelation.createMany({
      data: topParents.map((r) => ({
        parentId: r.id,
        childId: category.id,
        depth: 2,
        path: `${r.slug}/${slug}`,
      })),
    });

    revalidatePath("/admin/category-creation");

    return category;
  }

  await db.categoryRelation.createMany({
    data: relations.map((r) => ({
      parentId: r.childId,
      childId: category.id,
      depth: r.depth + 1,
      path: `${r.path}/${slug}`,
    })),
  });

  revalidatePath("/admin/category-creation");
  return category;
}

export type ParentCategoryDTO = {
  id: string; // CategoryRelation.id or Category.id for top-level
  label: string; // "Women's > Clothes"
  childId: string; // category that will receive children
};

export async function getParentCategories(): Promise<ParentCategoryDTO[]> {
  const relations = await db.categoryRelation.findMany({
    include: {
      parent: true,
      child: true,
    },
    orderBy: {
      path: "asc",
    },
  });

  const relationOptions = relations.map((r) => ({
    id: r.id, // IMPORTANT: relation id
    childId: r.childId, // where the new category attaches
    label: r.path
      .split("/")
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join(" > "),
  }));

  const topLevels = await db.category.findMany({
    where: {
      parents: { none: {} }, // no parent relations
    },
  });

  const topOptions = topLevels.map((cat) => ({
    id: cat.id,
    childId: "",
    label: cat.name,
  }));

  return [...topOptions, ...relationOptions];
}

export async function getParentCategoriesForDropDown(): Promise<
  ParentCategoryDTO[]
> {
  const relations = await db.categoryRelation.findMany({
    include: {
      parent: true,
      child: true,
    },
    orderBy: {
      path: "asc",
    },
  });

  const relationOptions = relations.map((r) => ({
    id: r.id, // IMPORTANT: relation id
    childId: r.childId, // where the new category attaches
    label: r.path
      .split("/")
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join(" > "),
  }));

  return relationOptions;
}
