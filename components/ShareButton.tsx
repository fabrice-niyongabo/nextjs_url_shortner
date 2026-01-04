"use client";

import { ClassNameValue, twMerge } from "tailwind-merge";
import { Button } from "./ui/button";
import { Share2 } from "lucide-react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import {
  EmailIcon,
  EmailShareButton,
  FacebookIcon,
  FacebookShareButton,
  LinkedinIcon,
  LinkedinShareButton,
  TelegramIcon,
  TelegramShareButton,
  TwitterIcon,
  TwitterShareButton,
  WhatsappIcon,
  WhatsappShareButton,
} from "react-share";

interface IProps {
  url: string;
  buttonClassName?: ClassNameValue;
}
function ShareButton({ url, buttonClassName }: IProps) {
  return (
    <Popover>
      <PopoverTrigger>
        <Button
          variant={"outline"}
          size={"sm"}
          className={twMerge(
            "hover:cursor-pointer hover:bg-amber-600 hover:text-white",
            buttonClassName
          )}
        >
          <Share2 />
          <span>Share</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="end">
        <div className="w-87.5 p-3">
          <h3 className="mb-3 font-semibold">Share this link on:</h3>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <FacebookShareButton url={url}>
              <div className="flex items-center justify-center gap-1 flex-col">
                <FacebookIcon size={32} round />
                <p className="text-xs">Facebook</p>
              </div>
            </FacebookShareButton>
            <WhatsappShareButton url={url}>
              <div className="flex items-center justify-center gap-1 flex-col">
                <WhatsappIcon size={32} round />
                <p className="text-xs">Whatsapp</p>
              </div>
            </WhatsappShareButton>
            <LinkedinShareButton url={url}>
              <div className="flex items-center justify-center gap-1 flex-col">
                <LinkedinIcon size={32} round />
                <p className="text-xs">Linkedin</p>
              </div>
            </LinkedinShareButton>
            <TwitterShareButton url={url}>
              <div className="flex items-center justify-center gap-1 flex-col">
                <TwitterIcon size={32} round />
                <p className="text-xs">X</p>
              </div>
            </TwitterShareButton>
            <EmailShareButton url={url}>
              <div className="flex items-center justify-center gap-1 flex-col">
                <EmailIcon size={32} round />
                <p className="text-xs">Email</p>
              </div>
            </EmailShareButton>
            <TelegramShareButton url={url}>
              <div className="flex items-center justify-center gap-1 flex-col">
                <TelegramIcon size={32} round />
                <p className="text-xs">Telegram</p>
              </div>
            </TelegramShareButton>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default ShareButton;
