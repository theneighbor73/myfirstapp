import UserButton from "@/modules/auth/components/user-button";
import { User } from "lucide-react";
import Navbar from "./Navbar";
import { Image, Music, Video, FileText } from "lucide-react";
import CategoryDropdown, {
  CategoryNode,
} from "@/modules/product/components/CategoryDropdownTest";

interface HeaderProps {
  title?: string;
}

// const categories: CategoryNode[] = [
//   {
//     label: "Women's Fashion",
//     icon: <Image className="size-4" />,
//     children: [
//       { label: "Blouse", icon: <Image /> },
//       { label: "Skirt", icon: <Video /> },
//       { label: "Shorts", icon: <Music /> },
//     ],
//   },
//   {
//     label: "Document Type",
//     icon: <FileText className="size-4" />,
//     children: [
//       { label: "Text Document" },
//       { label: "Spreadsheet" },
//       { label: "Presentation" },
//       { label: "Form" },
//     ],
//   },
// ];

const categories: CategoryNode[] = [
  {
    label: "Products",
    children: [
      {
        label: "Women",
        children: [
          {
            label: "Clothing",
            children: [
              { label: "Dresses" },
              { label: "Tops" },
              { label: "Bottoms" },
            ],
          },
        ],
      },
      {
        label: "Men",
        children: [
          {
            label: "Clothing",
            children: [
              {
                label: "Clothing",
                children: [
                  {
                    label: "Clothing",
                    children: [
                      { label: "Dresses" },
                      { label: "Tops" },
                      { label: "Bottoms" },
                    ],
                  },
                ],
              },
            ],
          },
          {
            label: "Underwear",
            children: [
              { label: "Dresses" },
              { label: "Tops" },
              { label: "Bottoms" },
            ],
          },
        ],
      },
    ],
  },
];

export default function Header({ title = "My App" }: HeaderProps) {
  return (
    <header className="bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-8 px-4 sm:px-6 lg:px-8">
        <a className="block" href="/">
          <span className="sr-only">Home</span>
          <img className="h-4" src="/next.svg" />
        </a>

        <div className="flex flex-1 items-center justify-end md:justify-between">
          <nav aria-label="Global" className="hidden md:block">
            <ul className="flex items-center gap-6 text-sm">
              <li>
                <CategoryDropdown data={categories} />
              </li>

              <li>
                <a
                  className="text-gray-500 transition hover:text-gray-500/75"
                  href="#"
                >
                  {" "}
                  Blog{" "}
                </a>
              </li>

              <li>
                <a
                  className="text-gray-500 transition hover:text-gray-500/75"
                  href="#"
                >
                  {" "}
                  History{" "}
                </a>
              </li>

              <li>
                <a
                  className="text-gray-500 transition hover:text-gray-500/75"
                  href="#"
                >
                  {" "}
                  Services{" "}
                </a>
              </li>

              <li>
                <a
                  className="text-gray-500 transition hover:text-gray-500/75"
                  href="#"
                >
                  {" "}
                  Projects{" "}
                </a>
              </li>

              <li>
                <a
                  className="text-gray-500 transition hover:text-gray-500/75"
                  href="#"
                >
                  {" "}
                  Blog{" "}
                </a>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <div className="sm:flex sm:gap-4">
              <UserButton />

              <Navbar />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
