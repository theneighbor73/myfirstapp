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
import { Image, Video, Music, FileText } from "lucide-react";

export type CategoryNode = {
  label: string;
  icon?: React.ReactNode;
  children?: CategoryNode[];
};

// function RenderCategory(node: CategoryNode) {
//   const hasChildren = node.children && node.children.length > 0;

//   if (!hasChildren) {
//     return (
//       <DropdownMenuItem>
//         {node.icon}
//         {node.label}
//       </DropdownMenuItem>
//     );
//   }

//   return (
//     <DropdownMenuSub>
//       <DropdownMenuSubTrigger className="px-2 py-1.5">
//         {node.icon}
//         {node.label}
//       </DropdownMenuSubTrigger>

//       <DropdownMenuSubContent>
//         {node.children!.map((child) => (
//           <div key={child.label}>{RenderCategory(child)}</div>
//         ))}
//       </DropdownMenuSubContent>
//     </DropdownMenuSub>
//   );
// }

function RenderCategory(node: CategoryNode, depth = 1) {
  const MAX_DEPTH = 5;
  const hasChildren = node.children && node.children.length > 0;
  const isTooDeep = depth >= MAX_DEPTH;

  // If no children OR we reached the maximum depth,
  // render a normal <DropdownMenuItem>
  if (!hasChildren || isTooDeep) {
    return (
      <DropdownMenuItem>
        {node.icon}
        {node.label}
      </DropdownMenuItem>
    );
  }

  // Otherwise, render submenu and recursively render children
  return (
    <DropdownMenuSub>
      <DropdownMenuSubTrigger>
        {node.icon}
        {node.label}
      </DropdownMenuSubTrigger>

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
          New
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
