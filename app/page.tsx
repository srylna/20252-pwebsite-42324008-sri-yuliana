import Image from "next/image";
import { lusitana } from "./fonts";
import { Button } from "@/components/ui/ui/button";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import AcmeLogo from "@/components/ui/dashboard/acme-logo";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen p-6">
      {/* Baris 1 */}
      <div className="bg-blue-500 h-20 rounded-lg p-4 items-end">
        <AcmeLogo /> 
      </div>
      {/* Baris 2 */}
      <div className="flex flex-col grow gap-4 mt-4 md:flex-row"> 
        {/* Baris 2 Kolom 1 */}
       <div className="flex flex-col bg-gray-200 md:w-2/5 rounded-lg justify-center px-6 py-10 md:px-20"> 
        {/* Segitiga */}
        <div className="border-b-black relative w-0 h-0 border-1-[15px] border-b-[26px] border-l-transparent border-r-transparent border-r-[15px]"></div>
        {/* Welcome Message */}
        <p
          className={`${lusitana.className} text-xl md:text-3xl md:leading-normal`}
          >
        <strong>Welcome to Acne</strong>. This is the example for the{" "}
        <Link
          href="https:nextjs.org/learn"
          target="blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover-underline"
          >
            Next.JS Learn Course
          </Link>
           , brough to yo by Vercel.
        </p>
        <Button
          className="mt-6 self-start bg-blue-500 text-white font-bold hover:bg-blue-400"
          variant="outline"
          size="lg"
        >
          Log In <ArrowRightIcon />
        </Button>
        </div>
        {/* Baris 2 Kolom 2*/}
        <div className="flex items-center p-6">
           <Image 
           src="/hero-desktop.png" 
           width={1000}
           height={760}
           alt="Dekstop Hero Image"
           className="hidden md:block"
          />
           <Image 
           src="/hero-mobile.png" 
           width={560}
           height={620} 
           alt="Mobile Hero Image"
           className="block md:hidden"
          />
           </div>
          </div>
    </main> 
  );
}
