import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./HeaderAPI.css";

const HeaderAPI = () => {
  const [logo, setLogo] = useState("");
  const [navLinks, setNavLinks] = useState([]);
  const [authLinks, setAuthLinks] = useState([]);
  const [isOpen, setIsOpen] = useState(false); // Hamburger toggle

  useEffect(() => {
    fetch("http://127.0.0.1:8000/header/")
      .then((res) => res.json())
      .then((data) => {
        setLogo(data.logo);
        setNavLinks(data.nav_links);
        setAuthLinks(data.auth_links);
      })
      .catch((err) => console.error("API Error:", err));
  }, []);

  return (
    <header className="header">
      <div className="logo">
        <h2>{logo}</h2>
      </div>

      {/* Hamburger button for mobile */}
      <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </button>

      {/* Navigation Links */}
      <nav className={isOpen ? "open" : ""}>
        <ul className="nav-links">
          {navLinks.map((item) => (
            <li key={item.id}>
              <Link to={item.path}>{item.title}</Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Auth Links */}
      <div className="auth-links">
        {authLinks.map((item) => (
          <Link key={item.id} to={item.path} className="auth-btn">
            {item.title}
          </Link>
        ))}
      </div>
    </header>
  );
};

export default HeaderAPI;





















































































// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import "./HeaderAPI.css";

// const HeaderAPI = () => {
//   const [logo, setLogo] = useState("");
//   const [navLinks, setNavLinks] = useState([]);
//   const [authLinks, setAuthLinks] = useState([]);

//   useEffect(() => {
//     fetch("http://127.0.0.1:8000/header/")
//       .then((res) => res.json())
//       .then((data) => { 
//         console.log("API DATA:",data);
//         setLogo(data.logo);
//         setNavLinks(data.nav_links);
//         setAuthLinks(data.auth_links);
//       })
//       .catch((err) => console.error("API Error:", err));
//   }, []);

//   return (
//     <header className="header">
//       {/* Logo */}
//       <div className="logo">
//         <h2>{logo}</h2>
//       </div>

//       {/* Navigation Links */}
//       <nav>
//         <ul className="nav-links">
//           {navLinks.map((item) => (
//             <li key={item.id}>
//               <Link to={item.path}>{item.title}</Link>
//             </li>
//           ))}
//         </ul>
//       </nav>

//       {/* Auth Links */}
//       <div className="auth-links">
//         {authLinks.map((item) => (
//           <Link key={item.id} to={item.path} className="auth-btn">
//             {item.title}
//           </Link>
//         ))}
//       </div>
//     </header>
//   );
// };

// export default HeaderAPI;