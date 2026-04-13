import { HiOutlineSearch } from "react-icons/hi";

const Search = () => {
  return (
    <div className="search">
      <div>
        <HiOutlineSearch size={23} color="#ffff" />
      </div>

      <input type="text" className="input" placeholder="search breeds" />
    </div>
  );
};

export default Search;
