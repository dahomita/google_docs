"use client";
import {
  BoldIcon,
  ItalicIcon,
  LucideIcon,
  MessageSquarePlusIcon,
  PrinterIcon,
  Redo2Icon,
  SpellCheckIcon,
  UnderlineIcon,
  Undo2Icon,
} from "lucide-react";
import { useEditorStore } from "@/store/use-editor-store";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
interface ToolbarButtonProps {
  onClick?: () => void;
  isActive?: boolean;
  icon: LucideIcon;
}
const ToolbarButton = ({
  onClick,
  isActive,
  icon: Icon,
}: ToolbarButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        // take care of priority in tailwind
        "text-sm h-7 min-w-7 flex items-center justify-center rounded-sm hover:bg-neutral-200/80",
        isActive && "bg-neutral-200/80"
      )}
    >
      <Icon className="size-4" />
    </button>
  );
};
export const Toolbar = () => {
  const { editor } = useEditorStore();
  console.log("Toolbar Editor :", { editor });
  const sections: {
    lable: string;
    icon: LucideIcon;
    onClick: () => void;
    isActive?: boolean;
  }[][] = [
    [
      {
        lable: "Undo",
        icon: Undo2Icon,
        onClick: () => editor?.chain().focus().undo().run(),
      },
      {
        lable: "Redo",
        icon: Redo2Icon,
        onClick: () => editor?.chain().focus().redo().run(),
      },
      {
        lable: "Print",
        icon: PrinterIcon,
        onClick: () => window.print(),
      },
      {
        lable: "Spell Check",
        icon: SpellCheckIcon,
        onClick: () => {
          const current = editor?.view.dom.getAttribute("spellcheck");
          editor?.view.dom.setAttribute(
            "spellcheck",
            current === "false" ? "true" : "false"
          );
        },
      },
    ],
    [
      {
        lable: "Bold",
        icon: BoldIcon,
        onClick: () => editor?.chain().focus().toggleBold().run(),
        isActive: editor?.isActive("bold"),
      },
      {
        lable: "Italic",
        icon: ItalicIcon,
        onClick: () => editor?.chain().focus().toggleItalic().run(),
        isActive: editor?.isActive("italic"),
      },
      {
        lable: "Underline",
        icon: UnderlineIcon,
        onClick: () => editor?.chain().focus().toggleUnderline().run(),
        isActive: false,
      },
    ],
    [
      {
        lable: "Comment",
        icon: MessageSquarePlusIcon,
        onClick: () => console.log("TODO: Comment"),
        isActive: editor?.isActive("underline"),
      },
    ],
  ];
  return (
    <div className="bg-[#F1F4F9] px-2.5 py-0.5 rounded-[24px] min-h-[40px] flex items-center gap-x-0.5 overflow-x-auto">
      {sections[0].map((item) => (
        <ToolbarButton key={item.lable} {...item} /> // map each item in sections[0] to ToolbarButton
      ))}
      <Separator orientation="vertical" className="h-6 bg-neutral-300" />
      {/*TODO: font family*/}
      <Separator orientation="vertical" className="h-6 bg-neutral-300" />
      {/*TODO: heading*/}
      <Separator orientation="vertical" className="h-6 bg-neutral-300" />
      {/*TODO: font size*/}
      <Separator orientation="vertical" className="h-6 bg-neutral-300" />
      {sections[1].map((item) => (
        <ToolbarButton key={item.lable} {...item} />
      ))}
      {/*TODO: text color*/}
      {/*TODO: highlight color*/}
      <Separator orientation="vertical" className="h-6 bg-neutral-300" />
      {/*TODO: link*/}
      {/*TODO: image*/}
      {/*TODO: align*/}
      {/*TODO: line height*/}
      {/*TODO: list*/}
      {sections[2].map((item) => (
        <ToolbarButton key={item.lable} {...item} />
      ))}
    </div>
  );
};
