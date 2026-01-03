import Link from "next/link";
import { ComponentType } from "react";
import { Button } from "../ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface IProps {
  label: string;
  icon: ComponentType<{ size?: number }>;
  href: string;
}

function SidebarItem(props: IProps) {
  return (
    <Link href={props.href}>
      <Tooltip>
        <TooltipTrigger>
          <Button variant={"ghost"} className="hover:cursor-pointer">
            <props.icon size={25} />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="right">
          <p>{props.label}</p>
        </TooltipContent>
      </Tooltip>
    </Link>
  );
}

export default SidebarItem;
