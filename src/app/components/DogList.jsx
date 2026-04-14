import Dog from "./Dog";

const Listview = () => {
  return (
    <div className="Doglist">
      <FetchList />
    </div>
  );
};

const FetchList = async () => {
  "use server";
  const url = "https://api.thedogapi.com/v1/breeds";
  const response = await fetch(url, {
    headers: {
      "x-api-key": process.env.API_KEY,
    },
  });

  const breeds = await response.json();

  return breeds.map((breed) => {
    return <Dog key={breed.id} DogName={breed.name} origin={breed.origin} image={breed.image.url} />;
  });
};

export default Listview;
