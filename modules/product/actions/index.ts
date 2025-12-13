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

  // Fetch parent relations to build depth + path
  //   const parentRelations = await db.categoryRelation.findMany({
  //     where: {
  //       childId: { in: parentIds },
  //     },
  //     orderBy: {
  //       depth: "desc",
  //     },
  //   });

  //   for (const parentId of parentIds) {
  //     const parentPathRelation = parentRelations.find(
  //       (r) => r.childId === parentId
  //     );

  //     const depth = parentPathRelation ? parentPathRelation.depth + 1 : 2;

  //     const parentCategory = await db.category.findUnique({
  //       where: { id: parentId },
  //     });

  //     if (!parentCategory) continue;

  //     const path = parentPathRelation
  //       ? `${parentPathRelation.path}/${slug}`
  //       : `${parentCategory.slug}/${slug}`;

  //     await db.categoryRelation.create({
  //       data: {
  //         parentId,
  //         childId: category.id,
  //         depth,
  //         path,
  //       },
  //     });
  //   }

  const relations = await db.categoryRelation.findMany({
    where: { id: { in: parentRelationIds } },
  });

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
  id: string; // CategoryRelation.id
  label: string; // "Women's > Clothes"
  childId: string; // category that will receive children
};

export async function getParentCategories(): Promise<ParentCategoryDTO[]> {
  //   const categories = await db.category.findMany({
  //     orderBy: { name: "asc" },
  //   });

  //   // For now: just flat labels (later we’ll add hierarchy paths)
  //   return categories.map((c) => ({
  //     id: c.id,
  //     label: c.name,
  //   }));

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
