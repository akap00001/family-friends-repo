import DogTag from "@/app/components/DogTag";
// import { Suspense } from "react";
// import StarElement from "@/app/components/StarElement";
// import Image from "next/image";

export default async function Single({ params }) {
  const { id } = params;

  const response = await fetch("https://api.thedogapi.com/v1/breeds", {
    headers: {
      "x-api-key": process.env.API_KEY,
    },
    cache: "no-store",
  });

  const breeds = await response.json();
  const breed = breeds.find((b) => b.id == id);

  if (!breed) {
    return <div>Breed not found</div>;
  } else {
    return <DogTag image={breed.image?.url} breed={breed.name} id={breed.id} />;
  }
}

// `https://api.thedogapi.com/v1/breeds/${id}`

// export default function Single({ params }) {
//   return (
//     <Suspense fallback={<div>Loading...</div>}>
//       <FetchBreedDetails id={params.id} />
//     </Suspense>
//   );
// }

// async function FetchBreedDetails({ id }) {
//   // const { id } = await params;
//   const response = await fetch("https://api.thedogapi.com/v1/breeds", {
//     headers: {
//       "x-api-key": process.env.API_KEY,
//     },
//   });
//   const breed = await response.json();
//   return <DogTag image={breed.image?.url} breed={breed.name} id={breed.id} />;
//   {

//   }
// }
