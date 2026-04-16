"use client";
import Image from "next/image";
import Link from "next/link";
import { FaRegStar } from "react-icons/fa";
import { IoIosArrowBack } from "react-icons/io";
import StarElement from "./StarElement";

const DogTag = ({ image, breed, id }) => {
  // console.log({ image, breed, id });
  return (
    <section>
      <div className="dog-pic">
        <div className="back">
          <Link href="/">
            <IoIosArrowBack color="#242424" />
          </Link>
        </div>

        <div className="star">
          <StarElement id={id} breed={breed} />
        </div>

        <div>
          <Image src={image} alt={breed} width={389} height={410} className="bigdog" />
        </div>

        <div className="tag">
          <Image src={image} alt={breed} width={32} height={32} className="minidog" />
          <p>{breed}</p>
        </div>
      </div>

      <div className="text">
        <h1>{breed}</h1>
        <ul>
          <li>Confident</li>
          <li>Alert</li>
          <li>Playful</li>
          <li>Loyal</li>
        </ul>

        <div>
          <h4>Breed description</h4>
          <p>Small, sturdy toy breed with a distinctive monkey-like expression and shaggy, wiry coat. Known for its confident, terrier-like personality despite its small size.</p>
        </div>

        <div>
          <h4>Breed history</h4>
          <p>Originating in 17th-century Germany, bred down from larger terriers to be skilled ratters in homes, kitchens and stables. Refined in Munich and Berlin, recognized by AKC in 1936. Name translates to 'monkey-like terrier</p>
        </div>
      </div>
    </section>
  );
};

export default DogTag;
