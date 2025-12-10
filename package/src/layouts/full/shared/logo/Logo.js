import { Link } from "react-router-dom";
import { styled, Box } from "@mui/material";
import darkLogo from "src/assets/images/logos/logo-tabaco.png";

const LinkStyled = styled(Link)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  maxWidth: 240,
  padding: "8px 0",
  textDecoration: "none",
}));

const Logo = () => {
  return (
    <Box display="flex" justifyContent="center" alignItems="center" width="100%">
      <LinkStyled to="/">
        <img
          src={darkLogo}
          alt="Logo tabaco"
          style={{ width: "100%", height: "auto", objectFit: "contain" }}
        />
      </LinkStyled>
    </Box>
  );
};

export default Logo;
