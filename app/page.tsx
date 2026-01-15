import { MoveRight } from "lucide-react";
import Container from "@/components/Container";
export default function Home() {
  return (
    <div className="bg-[#031F39] py-10">
      <Container>
        <h2 className="text-5xl text-white text-center font-medium">
          Build stronger digital connecttinns
        </h2>
        <p className="text-center text-white text-xl mt-5">
          Use our URL shortener to engage your audience and connect them to the
          right information. Build, edit, and track everything inside one
          Platform.
        </p>

        <div className="w-[60%] mx-auto bg-white rounded-4xl p-10 mt-10">
          <h3 className="font-bold text-[#031F39] text-3xl">
            Shorten a long link
          </h3>
          <p className="text-[#031F39] mt-3">No credit card required</p>

          <form className="mt-5">
            <p>Paste your long link here</p>
            <input
              type="text"
              placeholder="https://www.example.com/large-url"
              className="block w-full rounded-2xl border-2 border-gray-200 p-3 text-sm text-gray-700"
            />
            <button className="flex items-center justify-center bg-blue-500 text-white font-bold py-3 px-5 mt-5 gap-2 rounded-2xl hover:bg-amber-600 hover:cursor-pointer">
              <span>Get your link for free</span>
              <MoveRight size={30} />
            </button>
          </form>
        </div>
      </Container>
    </div>
  );
}
