import Search from "@/app/components/Search";
import DogList from "@/app/components/DogList";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Search />
      <div className="homelist">
        <div>
          <Link href="/single"></Link>
          <DogList />
        </div>
      </div>
    </div>
  );
}
