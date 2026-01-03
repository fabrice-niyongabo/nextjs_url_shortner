"use client";

import CustomButton from "@/components/ui/customButton";
import { Input } from "@/components/ui/input";
import { returnAxiosErrorMesssage, toastMessage } from "@/lib/helpers";
import axios from "axios";
import { Loader2Icon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ChangeEvent, FormEvent, useState } from "react";
import toast from "react-hot-toast";

function NewLinkForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUrlValid, setIsUrlValid] = useState(false);
  const [isLoadingMetadata, setIsLoadingMetaData] = useState(false);

  const [data, setData] = useState({
    destination: "",
    title: "",
    icon: "",
  });

  const fetchUrlMetaData = async () => {
    try {
      if (!data.destination) return;
      setIsLoadingMetaData(true);

      const res = await axios.post("/api/metadata", { url: data.destination });
      setData({ ...data, title: res.data.title, icon: res.data.image });
      setIsUrlValid(true);
    } catch (error) {
      setIsUrlValid(false);
      toastMessage(
        "error",
        "Failed to fetch URL metadata, Please make sure the URL is valid and reachable"
      );
    } finally {
      setIsLoadingMetaData(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isUrlValid) {
      toastMessage(
        "error",
        "Invalid URL, please make sure the URL is valid and reachable"
      );
      return;
    }

    setIsSubmitting(true);
    const promise = axios.post("/api/link", {
      url: data.destination,
      title: data.title,
      icon: data.icon,
    });

    toast.promise(promise, {
      loading: "Creating link...",
      success: () => {
        setIsSubmitting(false);
        setData({
          destination: "",
          title: "",
          icon: "",
        });
        router.push("/dashboard/links");
        return "URL has been shortened successfully";
      },
      error: (error) => {
        setIsSubmitting(false);
        return returnAxiosErrorMesssage(error);
      },
    });
  };

  return (
    <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
      <div className="flex gap-2 flex-col">
        <p className="tex-sm font-medium">Destination URL</p>
        <Input
          placeholder="https://example.com"
          className="disabled:bg-gray-100 disabled:text-gray-500"
          value={data.destination}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setData({ ...data, destination: e.target.value })
          }
          disabled={isSubmitting || isLoadingMetadata}
          onBlur={() => fetchUrlMetaData()}
        />
      </div>
      <div className="flex gap-2 flex-col">
        <p className="tex-sm font-medium">Title</p>
        <div className="flex items-center justify-between gap-5">
          <Input
            placeholder="Enter link title"
            className="disabled:bg-gray-100 disabled:text-gray-500"
            value={data.title}
            disabled={isSubmitting || isLoadingMetadata}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setData({ ...data, title: e.target.value })
            }
          />
          {isLoadingMetadata && <Loader2Icon className="animate-spin" />}
          {!isLoadingMetadata && data.icon && (
            <Image
              src={data.icon}
              alt={data.destination}
              height={35}
              width={35}
            />
          )}
        </div>
        <div>
          <CustomButton
            isLoading={isSubmitting}
            disabled={isSubmitting || isLoadingMetadata}
            type="submit"
            className="bg-blue-500 rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Create
          </CustomButton>
        </div>
      </div>
    </form>
  );
}

export default NewLinkForm;
