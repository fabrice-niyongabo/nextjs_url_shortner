"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { BsGoogle } from "react-icons/bs";
import Image from "next/image";
import { ChangeEvent, FormEvent, useState } from "react";
import CustomButton from "@/components/ui/customButton";
import { returnAxiosErrorMesssage, toastMessage } from "@/lib/helpers";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

function RegisterPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    if (form.name.trim().length === 0) {
      toastMessage("error", "Please provide your name");
      return;
    }

    if (form.email.trim().length === 0) {
      toastMessage("error", "Email is required");
      return;
    }

    if (form.password.length < 5) {
      toastMessage("error", "Password must be greater than 4 characters");
      return;
    }

    if (form.password != form.confirmPassword) {
      toastMessage("error", "Passwords do not match");
      return;
    }

    // make api call
    const promise = axios.post("/api/auth/register", {
      ...form,
    });

    setIsSubmitting(true);
    toast.promise(promise, {
      loading: "Creating your account...",
      success: (res) => {
        setIsSubmitting(false);
        setForm({ name: "", email: "", password: "", confirmPassword: "" });
        router.push("/login");
        return res.data.message;
      },
      error: (error) => {
        setIsSubmitting(false);
        return returnAxiosErrorMesssage(error);
      },
    });
  };

  return (
    <div className="grid grid-cols-3 min-h-screen">
      {/* register form main container */}
      <div className="bg-white p-20 col-span-2">
        <div className="w-[60%] mx-auto">
          <h3 className="text-3xl font-bold text-[#031F39]">
            Create your account
          </h3>
          <p className="text-sm text-[#031F39]">
            Already have an account?{" "}
            <Link href="/login" className="underline text-blue-600">
              Login
            </Link>
          </p>

          <Button
            variant="ghost"
            className="border py-1 px-3 flex items-center justify-center gap-3 my-5 w-full hover:cursor-pointer"
          >
            <BsGoogle />
            <span>Continue with Google</span>
          </Button>

          <div className="flex items-center w-full">
            <div className="flex-1 border-t border-gray-300"></div>
            <span className="px-3 text-gray-600 text-sm">OR</span>
            <div className="flex-1 border-t border-gray-300"></div>
          </div>

          <form className="mt-5 flex flex-col gap-3" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-1">
              <label htmlFor="name" className="text-xs font-semibold">
                Name
              </label>
              <Input
                className="focus:border-orange-500! disabled:bg-gray-100 disabled:text-gray-500"
                placeholder="Name"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                disabled={isSubmitting}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="email" className="text-xs font-semibold">
                Email
              </label>
              <Input
                className="focus:border-orange-500! disabled:bg-gray-100 disabled:text-gray-500"
                placeholder="Email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                disabled={isSubmitting}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="email" className="text-xs font-semibold">
                Password
              </label>
              <Input
                className="focus:border-orange-500! disabled:bg-gray-100 disabled:text-gray-500"
                placeholder="Password"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                disabled={isSubmitting}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="email" className="text-xs font-semibold">
                Repeat Password
              </label>
              <Input
                className="focus:border-orange-500! disabled:bg-gray-100 disabled:text-gray-500"
                placeholder="Repeat password"
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                disabled={isSubmitting}
              />
            </div>
            <CustomButton
              type="submit"
              className="rounded-md"
              isLoading={isSubmitting}
              disabled={isSubmitting}
            >
              Register
            </CustomButton>
          </form>
        </div>
      </div>
      {/* register form main container */}
      {/* register image container */}
      <div className="min-h-screen flex items-center justify-center p-5 bg-[#EDF2FF] flex-col">
        <Image
          alt="login"
          src="/images/register.png"
          width={400}
          height={400}
        />
        <p className="text-center text-sm text-[#031F39] font-semibold">
          Analyse your links and QR Codes as easily as creating them
        </p>
      </div>
      {/* register image container */}
    </div>
  );
}

export default RegisterPage;
