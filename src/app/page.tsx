import {cn} from "@/lib/utils";

const page = ()=>{
  return (
    <div className ={cn("text-red-400")}>
      <h1>Welcome to the Page</h1>
      <p>This is a sample page component.</p>
    </div>
  );
};

export default page;