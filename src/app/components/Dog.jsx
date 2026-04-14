import Image from "next/image";
import { FaRegStar } from "react-icons/fa";

const Dog = ({ DogName, origin, image }) => {
  return (
    <div className="Dog">
      <div className="starred">
        <button>
          <FaRegStar color="#ffffff" />
        </button>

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
