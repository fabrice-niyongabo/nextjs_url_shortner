import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { BsGoogle } from "react-icons/bs";
import Image from "next/image";

function LoginPage() {
  return (
    <div className="grid grid-cols-3 min-h-screen">
      {/* login form main container */}
      <div className="bg-white p-20 col-span-2">
        <div className="w-[60%] mx-auto">
          <h3 className="text-3xl font-bold text-[#031F39]">
            Log in and start sharing
          </h3>
          <p className="text-sm text-[#031F39]">
            Don't have an account?{" "}
            <Link href="/register" className="underline text-blue-600">
              Sign up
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

          <form className="mt-5 flex flex-col gap-3">
            <div className="flex gap-1 flex-col">
              <label htmlFor="email" className="text-sm font-bold">
                Email
              </label>
              <Input
                type="email"
                placeholder="Email"
                className="focus:border-orange-500! disabled:bg-gray-100 disabled:text-gray-500"
              />
            </div>
            <div className="flex gap-1 flex-col">
              <label htmlFor="password" className="text-sm font-bold">
                Password
              </label>
              <Input
                type="password"
                placeholder="Password"
                className="focus:border-orange-500! disabled:bg-gray-100 disabled:text-gray-500"
              />
            </div>
            <div className="text-right">
              <Link href="#" className=" underline text-blue-700 text-sm">
                Forgot your password?
              </Link>
            </div>
            <Button type="submit">Log in</Button>
          </form>
        </div>
      </div>
      {/* login form main container */}
      {/* login image container */}
      <div className="min-h-screen flex items-center justify-center p-5 bg-[#EDF2FF] flex-col">
        <Image alt="login" src="/images/login.png" width={400} height={400} />
        <p className="text-center text-sm text-[#031F39] font-semibold">
          Analyse your links and QR Codes as easily as creating them
        </p>
      </div>
      {/* login image container */}
    </div>
  );
}

export default LoginPage;
