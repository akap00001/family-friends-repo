import Image from "next/image";
import { FaRegStar } from "react-icons/fa";

const Listview = () => {
  return (
    <div className="list">
      <div className="starred">
        <button>
          <FaRegStar color="#ffffff" />
        </button>

        <Image alt="Cat" src="https://placecats.com/neo/300/200" width={160} height={114} className="cats" />
      </div>

      <div className="info">
        <p className="bold">Airedale Terrier</p>
        <p className="light">
          Yorkshire, <br /> England
        </p>
      </div>
    </div>
  );
};

export default Listview;
