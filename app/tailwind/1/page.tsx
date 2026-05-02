import { Button } from "@/components/ui/ui/button";
import { ArrowUpIcon, ArrowUpLeftIcon } from "lucide-react";

export default function page() {
  return (
    <div className="p-4 space-y-4">  
      <div className="text-center">
       <h1 className="font-bold text-3xl">
         Halaman Tailwind + ShadCD Desain Sistem 
       </h1>
      </div>
      <div className="p-4 border-2 border-amber-600 rounded-lg"> 
      <p>ShadCN Button</p>
      <Button variant="destructive" size="lg">
        Button
        </Button>
   <Button 
   className="rounded-full" 
   variant="outline" 
   size="icon" 
   aria-label="Submit"
   >
    <ArrowUpLeftIcon />
   </Button>
  </div>
  </div>
  );
}


