import { useEffect, useRef, useState } from "react";
import Icon from "@mdi/react";
import { mdiMenu, mdiGift, mdiGiftOpen } from "@mdi/js";

function Dropdown({ children, menu = true }) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  return (
    <div className={`dropdown${menu ? "" : "-all"}`} ref={ref}>
      <button
        className={`menu-btn${menu ? "" : "-all"}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {menu ? (
          <Icon path={mdiMenu} size={1} />
        ) : isOpen ? (
          <Icon path={mdiGiftOpen} size={1} />
        ) : (
          <Icon path={mdiGift} size={1} />
        )}
      </button>
      {isOpen && <div className={`menu${menu ? "" : "-all"}`}>{children}</div>}
    </div>
  );
}

export default Dropdown;
