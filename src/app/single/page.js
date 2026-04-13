import Image from "next/image";
import Link from "next/link";
import { FaRegStar } from "react-icons/fa";
import { IoIosArrowBack } from "react-icons/io";

export default function Single() {
  return (
    <section>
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
          <Image alt="Cat" src="https://placecats.com/neo/300/200" width={389} height={410} className="bigcat" />
        </div>

        <div className="tag">
          <Image alt="Cat" src="https://placecats.com/neo/300/200" width={32} height={32} className="minicat" />
          <p>Affenpinscher</p>
        </div>
      </div>

      <div className="text">
        <h1>Affenpinscher</h1>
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
}
