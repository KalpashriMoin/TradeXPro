// import React, { useState } from "react";

// function LoginPage() {   // ✅ Capitalized
//   const [formData, setFormData] = useState({
//     email: "",
//     password: ""
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Login Submitted:", formData);
//     alert("Login successful!");
//   };

//   return (
//     <div
//       className="container-fluid d-flex align-items-center justify-content-center"
//       style={{
//         minHeight: "100vh",
//         backgroundImage: "url('/media/login.jpg')",
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//         backgroundRepeat: "no-repeat"
//       }}
//     >
//       <div className="row justify-content-center w-100">
//         <div className="col-md-6 col-lg-4">
//           <div className="card shadow-lg border-0 rounded-3 bg-white bg-opacity-90">
//             <div className="card-body p-4">
//               <h3 className="text-center mb-4">Welcome Back</h3>
//               <form onSubmit={handleSubmit}>
//                 <div className="mb-3">
//                   <label htmlFor="email" className="form-label">Email address</label>
//                   <input
//                     type="email"
//                     className="form-control"
//                     id="email"
//                     name="email"
//                     placeholder="Enter your email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     required
//                   />
//                 </div>

//                 <div className="mb-3">
//                   <label htmlFor="password" className="form-label">Password</label>
//                   <input
//                     type="password"
//                     className="form-control"
//                     id="password"
//                     name="password"
//                     placeholder="Enter password"
//                     value={formData.password}
//                     onChange={handleChange}
//                     required
//                   />
//                 </div>

//                 <div className="d-flex justify-content-between align-items-center mb-3">
//                   <div className="form-check">
//                     <input className="form-check-input" type="checkbox" id="rememberMe" />
//                     <label className="form-check-label" htmlFor="rememberMe">
//                       Remember me
//                     </label>
//                   </div>
//                   <a href="/forgot-password" className="small">
//                     Forgot password?
//                   </a>
//                 </div>

//                 <div className="d-grid">
//                   <button type="submit" className="btn btn-primary">
//                     Login
//                   </button>
//                 </div>
//               </form>

//               <p className="text-center mt-3">
//                 Don’t have an account? <a href="/signup">Sign Up</a>
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default LoginPage;   

import React, { useState } from "react";
import axios from "axios";

function LoginPage() {   // ✅ Capitalized
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:3002/login", {
        email: formData.email,
        password: formData.password,
      });
      alert(res.data.message || "Login successful!");
      console.log("Login Response:", res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Error logging in");
    }
  };

  return (
    <div
      className="container-fluid d-flex align-items-center justify-content-center"
      style={{
        minHeight: "100vh",
        backgroundImage: "url('/media/login.jpg')", // ✅ add image inside public/media
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      <div className="row justify-content-center w-100">
        <div className="col-md-6 col-lg-4">
          <div className="card shadow-lg border-0 rounded-3 bg-white bg-opacity-90">
            <div className="card-body p-4">
              <h3 className="text-center mb-4">Welcome Back</h3>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email address</label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="password" className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    id="password"
                    name="password"
                    placeholder="Enter password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div className="form-check">
                    <input className="form-check-input" type="checkbox" id="rememberMe" />
                    <label className="form-check-label" htmlFor="rememberMe">
                      Remember me
                    </label>
                  </div>
                  <a href="/forgot-password" className="small">
                    Forgot password?
                  </a>
                </div>

                <div className="d-grid">
                  <button type="submit" className="btn btn-primary">
                    Login
                  </button>
                </div>
              </form>

              <p className="text-center mt-3">
                Don’t have an account? <a href="/signup">Sign Up</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;

