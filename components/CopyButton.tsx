"use client";

import { ClassNameValue, twMerge } from "tailwind-merge";
import { Button } from "./ui/button";
import { CopyIcon } from "lucide-react";

interface IProps {
  textToCopy: string;
  className?: ClassNameValue;
}
function CopyButton(props: IProps) {
  return (
    <Button
      variant={"outline"}
      size={"sm"}
      className={twMerge(
        "hover:cursor-pointer hover:bg-amber-600 hover:text-white",
        props.className
      )}
    >
      <CopyIcon />
      <span>Copy</span>
    </Button>
  );
}

export default CopyButton;
