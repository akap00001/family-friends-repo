import Image from "next/image";
import Search from "@/app/components/Search";
import DogList from "@/app/components/DogList";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Search />
      <div className="doglist">
        <Link href="/single">
          <DogList />
        </Link>

        <DogList />
        <DogList />
        <DogList />
        <DogList />
        <DogList />
      </div>
    </div>
  );
}
