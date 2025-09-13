// import React from "react";
// import {Link} from "react-router-dom";

// function Navbar() {
//   return (
//     <nav
//       class="navbar navbar-expand-lg border-bottom"
//       style={{ backgroundColor: "#FFF" }}
//     >
//       <div class="container p-2">
//         <a class="navbar-brand" href="#">
//           <img
//             src="media/logo.svg"
//             style={{ width: "150%" }}
//             alt="Logo"
//           />
//         </a>
//         <button
//           class="navbar-toggler"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#navbarSupportedContent"
//           aria-controls="navbarSupportedContent"
//           aria-expanded="false"
//           aria-label="Toggle navigation"
//         >
//           <span class="navbar-toggler-icon"></span>
//         </button>
//         <div class="collapse navbar-collapse" id="navbarSupportedContent">
//           <form class="d-flex" role="search">
//             <ul class="navbar-nav mb-lg-0">
//               <li class="nav-item">
//                 <a class="nav-link active" aria-current="page" href="">
//                   Signup
//                 </a>
//               </li>
//               <li class="nav-item">
//                 <a class="nav-link active" aria-current="page" href="">
//                   About
//                 </a>
//               </li>
//               <li class="nav-item">
//                 <a class="nav-link active" href="">
//                   Products
//                 </a>
//               </li>
//               <li class="nav-item">
//                 <a class="nav-link active" href="">
//                   Pricing
//                 </a>
//               </li>
//               <li class="nav-item">
//                 <a class="nav-link active" href="">
//                   Support
//                 </a>
//               </li>
//             </ul>
//           </form>
//         </div>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;

// import React from "react";
// import { Link } from "react-router-dom";


// function Navbar() {
//   return (
//     <nav
//       class="navbar navbar-expand-lg border-bottom"
//       style={{ backgroundColor: "#FFF" }}
//     >
//     <nav className="navbar">
//       <ul className="nav-links">
//         <li>
//           <Link to="/" className="nav-link">Home</Link>
//         </li>
//         <li>
//           <Link to="/products" className="nav-link">Products</Link>
//         </li>
//         <li>
//           <Link to="/pricing" className="nav-link">Pricing</Link>
//         </li>
//         <li>
//           <Link to="/support" className="nav-link">Support</Link>
//         </li>
//         <li>
//           <Link to="/about" className="nav-link">About</Link>
//         </li>
//         <li>
//           <Link to="/signup" className="nav-link">Signup</Link>
//         </li>
//       </ul>
//     </nav>
//     </nav>
//   );
// }

// export default Navbar;

import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg border-bottom"
      style={{ backgroundColor: "#FFF" }}
    >
      <div className="container p-2">
        {/* Brand / Logo */}
        <Link className="navbar-brand" to="/">
          <img
            src="media/logo.svg"
            style={{ width: "150%" }}
            alt="Logo"
          />
        </Link>

        {/* Toggler (mobile) */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav links */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/signup">
                Signup
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/products">
                Products
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/pricing">
                Pricing
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/support">
                Support
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
