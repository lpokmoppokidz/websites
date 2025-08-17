import React from "react";
import "./Stick.scss";
import { IoIosArrowDown } from "react-icons/io";
import useSticky from "../../hooks/StickyHook";

const Stick = () => {
  const isSticky = useSticky();
  const language = ["English", "French", "Spanish"];
  return (
    <div className={`stick-component ${isSticky ? "sticky" : ""}`}>
      <div className="stick-left-placeholder"></div>
      <div className="stick-center">
        <p>Summer Sale For All Swim Suits and Free Express Delivery - OFF 50%!</p>
        <button className="stick-button">Shop Now</button>
      </div>
      <div className="choseLanguage">
        <select>
          {language.map((lang, index) => (
            <option key={index} value={lang.toLowerCase()}>
              {lang}
            </option>
          ))}
        </select>
        <button className="stick-button">
          <IoIosArrowDown />
        </button>
      </div>
    </div>
  );
};

export default Stick;
