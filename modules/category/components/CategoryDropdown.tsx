import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export type FlatCategory = {
  id: string;
  childId: string;
  label: string;
};

export type CategoryNode = {
  label: string;
  children?: CategoryNode[];
};

export function buildCategoryTree(rows: FlatCategory[]): CategoryNode[] {
  const root: CategoryNode[] = [];

  for (const row of rows) {
    const parts = row.label.split(" > ");

    let currentLevel = root;

    for (const part of parts) {
      let existing = currentLevel.find((n) => n.label === part);

      if (!existing) {
        existing = { label: part, children: [] };
        currentLevel.push(existing);
      }

      currentLevel = existing.children!;
    }
  }

  return root;
}

function RenderCategory(node: CategoryNode, depth = 1) {
  const MAX_DEPTH = 6;
  const hasChildren = node.children && node.children.length > 0;

  if (!hasChildren || depth >= MAX_DEPTH) {
    return <DropdownMenuItem>{node.label}</DropdownMenuItem>;
  }

  return (
    <DropdownMenuSub>
      <DropdownMenuSubTrigger>{node.label}</DropdownMenuSubTrigger>
      <DropdownMenuSubContent>
        {node.children!.map((child) => (
          <div key={child.label}>{RenderCategory(child, depth + 1)}</div>
        ))}
      </DropdownMenuSubContent>
    </DropdownMenuSub>
  );
}

export default function CategoryDropdown({ data }: { data: CategoryNode[] }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          <Plus className="h-4 w-4" />
          Collection
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-56">
        {data.map((node) => (
          <div key={node.label}>{RenderCategory(node)}</div>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
