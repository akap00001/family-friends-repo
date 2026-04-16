import Dog from "./Dog";
import Link from "next/link";

const DogList = ({ searchParams }) => {
  return (
    <div className="Doglist">
      <FetchList searchParams={searchParams} />
    </div>
  );
};

const FetchList = async ({ searchParams }) => {
  "use server";
  // const { query } = await searchParams;
  const query = searchParams?.query;
  const url = query ? `https://api.thedogapi.com/v1/breeds/search?q=${query}` : "https://api.thedogapi.com/v1/breeds";
  const response = await fetch(url, {
    headers: {
      "x-api-key": process.env.API_KEY,
    },
  });

  const breeds = await response.json();

  return breeds.map((breed) => {
    // console.log("BREED ID:", breed.id);

    return (
      <Link key={breed.id} href={`/single/${breed.id}`}>
        <Dog key={breed.id} id={breed.id} DogName={breed.name} origin={breed.origin} image={breed.image?.url} />
      </Link>
    );
  });
};

export default DogList;
