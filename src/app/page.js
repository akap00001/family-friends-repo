import Search from "@/app/components/Search";
import DogList from "@/app/components/DogList";
import Link from "next/link";
import { Suspense } from "react";

export default function Home({ searchParams }) {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Search />
      <div className="homelist">
        <Suspense fallback={<div>Loading dogs...</div>}>
          <DogList searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}

{
  /* <Link href="/single"></Link> */
}
