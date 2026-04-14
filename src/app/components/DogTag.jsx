import Image from "next/image";
import Link from "next/link";
import { FaRegStar } from "react-icons/fa";
import { IoIosArrowBack } from "react-icons/io";

const DogTag = ({ image }) => {
  return (
    <div className="dog-pic">
      <div className="back">
        <Link href="/">
          <IoIosArrowBack color="#242424" />
        </Link>
      </div>

      <button className="star">
        <FaRegStar color="#ffffff" size={32} />
      </button>

      <div>
        <Image src={image} alt="Dog" width={389} height={410} className="bigdog" />
      </div>

      <div className="tag">
        <Image src={image} alt="Dog" width={32} height={32} className="minidog" />
        <p>Affenpinscher</p>
      </div>
    </div>
  );
};

export default DogTag;
