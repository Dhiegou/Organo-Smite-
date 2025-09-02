import "./Footer.css";

const Footer = (props) => {
  return (
    <footer className="footer">
      <div className="logoSmite">
        <a
          href="https://www.smite2.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src="./images/footer.png" alt="Smite 2 logo" />
        </a>
      </div>
      <div className="icons">
        <a
          href="https://www.linkedin.com/in/dhiegoudev/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 
              2.761 2.239 5 5 5h14c2.761 0 5-2.239 
              5-5v-14c0-2.761-2.239-5-5-5zm-11 
              19h-3v-10h3v10zm-1.5-11.268c-.966 
              0-1.75-.784-1.75-1.75s.784-1.75 
              1.75-1.75 1.75.784 1.75 1.75-.784 
              1.75-1.75 1.75zm13.5 11.268h-3v-5.604c0-1.337-.026-3.063-1.865-3.063-1.865 
              0-2.151 1.459-2.151 2.967v5.7h-3v-10h2.881v1.367h.041c.401-.761 
              1.379-1.562 2.838-1.562 3.034 0 3.595 1.997 
              3.595 4.593v5.602z"
            />
          </svg>
        </a>
        <a
          href="https://github.com/Dhiegou"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="M12 .297c-6.63 0-12 5.373-12 
              12 0 5.303 3.438 9.8 8.205 
              11.385.6.113.82-.258.82-.577 
              0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.744.084-.729.084-.729 
              1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 
              1.305 3.495.998.108-.775.418-1.305.762-1.605-2.665-.3-5.467-1.332-5.467-5.931 
              0-1.31.467-2.381 1.236-3.221-.124-.303-.536-1.523.117-3.176 
              0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 
              3.003-.404 1.02.005 2.047.138 3.006.404 
              2.291-1.552 3.297-1.23 3.297-1.23.653 
              1.653.242 2.873.118 3.176.77.84 1.235 1.911 
              1.235 3.221 0 4.609-2.807 5.625-5.479 
              5.921.43.372.823 1.102.823 2.222 
              0 1.606-.015 2.896-.015 3.286 0 .319.216.694.825.576 
              4.765-1.584 8.2-6.081 8.2-11.384 
              0-6.627-5.373-12-12-12z"
            />
          </svg>
        </a>
      </div>
    </footer>
  );
};

export default Footer;
