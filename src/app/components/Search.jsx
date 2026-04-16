import { HiOutlineSearch } from "react-icons/hi";

const Search = () => {
  return (
    <form className="search">
      <button type="submit" className="load">
        <HiOutlineSearch size={23} color="#ffff" />
      </button>

      <input type="search" name="query" className="input" placeholder="search breeds" />
    </form>
  );
};

export default Search;
