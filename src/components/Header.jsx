import { useAuth } from "../hooks/useAuth";
import styles from "./Header.module.css";
import { CgProfile } from "react-icons/cg";
import { CiSearch } from "react-icons/ci";
import Search from "./Search";
import { useEffect, useState } from "react";

const Header = ({ onSearch }) => {
  const { logout } = useAuth();

  const [search, setSearch] = useState("");
  const [openMenu, setOpenMenu] = useState(false);

  const handleSearch = (val) => {
    setSearch(val);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(search);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  return (
    <header className={styles.header}>
      <div className={styles.searchBox}>
        <span>
          <CiSearch />
        </span>
        <Search value={search} onChange={handleSearch} />
      </div>

      <span className={styles.line}></span>

      {/* Profile Button */}
      <div className={styles.profileWrapper}>
        <button
          className={styles.profileBtn}
          onClick={() => setOpenMenu((prev) => !prev)}
        >
          <CgProfile />
          <div>
            <p>محمد مهدی فرد</p>
            <span>مدیر</span>
          </div>
        </button>

        {/* Dropdown Menu */}
        {openMenu && (
          <div className={styles.dropdown}>
            <button className={styles.dropdownItem} onClick={logout}>
              خروج
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
