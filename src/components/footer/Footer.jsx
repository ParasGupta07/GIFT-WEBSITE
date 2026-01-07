import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <div className="footer">
      <div className="footer-container">
        <div className="footer-column footer-store">
          <div className="footer-heading">OUR STORE</div>
          <div className="footer-para">
            We promise we'll get back to you promptly- your gifting needs are
            always on our minds!
          </div>
          <div className="footer-subheading">
            Monday - Friday 8am - 6pm pts.
          </div>
        </div>
        <div className="footer-column footer-info">
          <div className="footer-heading">INFORMATION</div>
          <ul className="footer-list">
            <li className="footer-list-item">My account</li>
            <li className="footer-list-item">Track Orders</li>
            <li className="footer-list-item">Reminder Service</li>
            <li className="footer-list-item">Shipping & Returns</li>
            <li className="footer-list-item">Sign Up</li>
          </ul>
        </div>
        <div className="footer-column footer-services">
          <div className="footer-heading">SERVICES</div>
          <ul className="footer-list">
            <li className="footer-list-item">Size Charts</li>
            <li className="footer-list-item">Contact Us</li>
            <li className="footer-list-item">How To Order</li>
            <li className="footer-list-item">FAQ</li>
            <li className="footer-list-item">Size Charts</li>
          </ul>
        </div>
        <div className="footer-column footer-newsletter">
          <div className="footer-heading">NEWSLETTER SIGNUP</div>
          <div className="footer-para">For News & Special Offers</div>
          <input
            type="email"
            className="footer-input"
            placeholder="email@gifymo.com"
          />
          <button className="footer-button">Submit</button>
        </div>
      </div>
      <div className="below-footer">
        <div className="footer-copyright">
          Copyright© 2021 <span>&nbsp;Gifymo</span>. All Rights Reserved.
        </div>
        <div className="footer-social-icons">
        <button className="social-icon-button">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          height="24"
          width="24"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="icon"
        >
          <path
            clipRule="evenodd"
            d="M3 8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8Zm5-3a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H8Zm7.597 2.214a1 1 0 0 1 1-1h.01a1 1 0 1 1 0 2h-.01a1 1 0 0 1-1-1ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-5 3a5 5 0 1 1 10 0 5 5 0 0 1-10 0Z"
            fillRule="evenodd"
            fill="currentColor"
          ></path>
        </svg>
      </button>
      <button className="social-icon-button">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          height="24"
          width="24"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="icon"
        >
          <path
            clipRule="evenodd"
            d="M12 4a8 8 0 0 0-6.895 12.06l.569.718-.697 2.359 2.32-.648.379.243A8 8 0 1 0 12 4ZM2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10a9.96 9.96 0 0 1-5.016-1.347l-4.948 1.382 1.426-4.829-.006-.007-.033-.055A9.958 9.958 0 0 1 2 12Z"
            fillRule="evenodd"
            fill="currentColor"
          ></path>
          <path
            d="M16.735 13.492c-.038-.018-1.497-.736-1.756-.83a1.008 1.008 0 0 0-.34-.075c-.196 0-.362.098-.49.291-.146.217-.587.732-.723.886-.018.02-.042.045-.057.045-.013 0-.239-.093-.307-.123-1.564-.68-2.751-2.313-2.914-2.589-.023-.04-.024-.057-.024-.057.005-.021.058-.074.085-.101.08-.079.166-.182.249-.283l.117-.14c.121-.14.175-.25.237-.375l.033-.066a.68.68 0 0 0-.02-.64c-.034-.069-.65-1.555-.715-1.711-.158-.377-.366-.552-.655-.552-.027 0 0 0-.112.005-.137.005-.883.104-1.213.311-.35.22-.94.924-.94 2.16 0 1.112.705 2.162 1.008 2.561l.041.06c1.161 1.695 2.608 2.951 4.074 3.537 1.412.564 2.081.63 2.461.63.16 0 .288-.013.4-.024l.072-.007c.488-.043 1.56-.599 1.804-1.276.192-.534.243-1.117.115-1.329-.088-.144-.239-.216-.43-.308Z"
            fill="currentColor"
          ></path>
        </svg>
      </button>
      <button className="social-icon-button">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          height="24"
          width="24"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="icon"
        >
          <path
            clipRule="evenodd"
            d="M22 5.892a8.178 8.178 0 0 1-2.355.635 4.074 4.074 0 0 0 1.8-2.235 8.343 8.343 0 0 1-2.605.981A4.13 4.13 0 0 0 15.85 4a4.068 4.068 0 0 0-4.1 4.038c0 .31.035.618.105.919A11.705 11.705 0 0 1 3.4 4.734a4.006 4.006 0 0 0 1.268 5.392 4.165 4.165 0 0 1-1.859-.5v.05A4.057 4.057 0 0 0 6.1 13.635a4.192 4.192 0 0 1-1.856.07 4.108 4.108 0 0 0 3.831 2.807A8.36 8.36 0 0 1 2 18.184 11.732 11.732 0 0 0 8.291 20 11.502 11.502 0 0 0 19.964 8.5c0-.177 0-.349-.012-.523A8.143 8.143 0 0 0 22 5.892Z"
            fillRule="evenodd"
          ></path>
        </svg>
      </button>
      <button className="social-icon-button">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          height="24"
          width="24"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="icon"
        >
          <path
            clipRule="evenodd"
            d="M21.7 8.037a4.26 4.26 0 0 0-.789-1.964 2.84 2.84 0 0 0-1.984-.839c-2.767-.2-6.926-.2-6.926-.2s-4.157 0-6.928.2a2.836 2.836 0 0 0-1.983.839 4.225 4.225 0 0 0-.79 1.965 30.146 30.146 0 0 0-.2 3.206v1.5a30.12 30.12 0 0 0 .2 3.206c.094.712.364 1.39.784 1.972.604.536 1.38.837 2.187.848 1.583.151 6.731.2 6.731.2s4.161 0 6.928-.2a2.844 2.844 0 0 0 1.985-.84 4.27 4.27 0 0 0 .787-1.965 30.12 30.12 0 0 0 .2-3.206v-1.516a30.672 30.672 0 0 0-.202-3.206Zm-11.692 6.554v-5.62l5.4 2.819-5.4 2.801Z"
            fillRule="evenodd"
          ></path>
        </svg>
      </button>
      <button className="social-icon-button">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          height="24"
          width="24"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="icon"
        >
          <path
            d="M12 2.04c-5.524 0-10 4.476-10 10 0 4.991 3.656 9.12 8.437 9.879v-6.99H7.897v-2.89h2.54V9.843c0-2.513 1.493-3.89 3.777-3.89 1.095 0 2.238.195 2.238.195v2.46h-1.26c-1.24 0-1.625.772-1.625 1.562v1.878h2.773l-.444 2.89h-2.329V21.92C18.345 21.162 22 17.03 22 12.04c0-5.524-4.476-10-10-10Z"
          ></path>
        </svg>
      </button>
        </div>
      </div>
    </div>
  );
}
