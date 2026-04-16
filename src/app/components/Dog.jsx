import Image from "next/image";
import StarElement from "@/app/components/StarElement";

const Dog = ({ DogName, origin, image, id }) => {
  return (
    <div className="Dog">
      <div className="starred">
        <StarElement id={id} breed={DogName} />

        <Image src={image} alt="Cat" width={160} height={114} className="dogs" />
      </div>

      <div className="info">
        <p className="bold">{DogName}</p>
        <p className="light">{origin}</p>
      </div>
    </div>
  );
};

export default Dog;
