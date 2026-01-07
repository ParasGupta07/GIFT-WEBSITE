import React from "react";
import "./Iconbox.css";

export default function Iconbox({ onZoomClick }) {
  return (
    <div className="button-container">
      <button className="button" onClick={onZoomClick}>
        <img
          width="24"
          height="24"
          src="https://img.icons8.com/fluency-systems-regular/24/FFFFFF/zoom-in--v1.png"
          alt="zoom-in--v1"
        />
      </button>
      <button className="button">
        <img
          width="24"
          height="24"
          src="https://img.icons8.com/forma-thin/24/FFFFFF/add-shopping-cart--v1.png"
          alt="add-shopping-cart--v1"
        />
      </button>
      <button className="button">
        <label className="ui-bookmark">
          <input type="checkbox" />
          <div className="bookmark">
            <svg
              viewBox="0 0 16 16"
              className="bi bi-heart-fill"
              height="25"
              width="25"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314"
                fillRule="evenodd"
              ></path>
            </svg>
          </div>
        </label>
      </button>
    </div>
  );
}
