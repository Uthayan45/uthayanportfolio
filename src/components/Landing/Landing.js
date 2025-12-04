import React, { useContext } from "react";
import { Button } from "@mui/material";
import { styled } from "@mui/material/styles";
import { NavHashLink as NavLink } from "react-router-hash-link";
import "./Landing.css";
import { ThemeContext } from "../../contexts/ThemeContext";
import { headerData } from "../../data/headerData";

// 🔥 Neon Resume Button
const NeonResumeBtn = styled(Button)(({ customPrimary, customTertiary }) => ({
  color: "#fff",
  borderRadius: "12px",
  textTransform: "inherit",
  width: "170px",
  height: "50px",
  fontSize: "1rem",
  background: `linear-gradient(135deg, ${customPrimary}, ${customTertiary})`,
  boxShadow: `0 0 20px ${customPrimary}`,
  transition: "0.4s ease",
  "&:hover": {
    transform: "translateY(-4px)",
    boxShadow: `0 0 35px ${customTertiary}`,
  },
}));

// 🔥 Outline Contact Button
const OutlineContactBtn = styled(Button)(({ customPrimary }) => ({
  color: customPrimary,
  borderRadius: "12px",
  textTransform: "inherit",
  width: "170px",
  height: "50px",
  fontSize: "1rem",
  border: `2px solid ${customPrimary}`,
  transition: "0.4s ease",
  "&:hover": {
    backgroundColor: customPrimary,
    color: "#fff",
  },
}));

function Landing() {
  const { theme, drawerOpen } = useContext(ThemeContext);

  const customThemeProps = {
    customPrimary: theme.primary,
    customSecondary: theme.secondary,
    customTertiary: theme.tertiary,
  };

  return (
    <section
      className="alt-hero-wrapper"
      style={{
        background: "radial-gradient(circle at top, #1a2a6c, #000)",
      }}
    >
      <div className="alt-hero-container">

        {/* LEFT TEXT */}
        <div className={`alt-hero-text ${drawerOpen ? "fade-hide" : ""}`}>
          <span className="alt-badge">{headerData.title}</span>
          <h1 className="alt-name">{headerData.name}</h1>
          <p className="alt-desc">{headerData.desciption}</p>

          <div className="alt-btn-row">
            {headerData.resumePdf && (
              <a
                href={headerData.resumePdf}
                download="resume"
                target="_blank"
                rel="noreferrer"
              >
                <NeonResumeBtn {...customThemeProps}>
                  Download CV
                </NeonResumeBtn>
              </a>
            )}

            <NavLink to="/#contacts" smooth={true} duration={1500}>
              <OutlineContactBtn {...customThemeProps}>
                Contact Me
              </OutlineContactBtn>
            </NavLink>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="alt-hero-image-box">
          <div className="alt-glow-ring"></div>
          <img
            src={headerData.image}
            alt="profile"
            className="alt-hero-image"
          />
        </div>

      </div>
    </section>
  );
}

export default Landing;
