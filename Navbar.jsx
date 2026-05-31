import { AppBar, Toolbar, Button } from "@mui/material";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <AppBar position="static">
      <Toolbar>

        <Button color="inherit" component={Link} to="/">
          Home
        </Button>

        <Button color="inherit" component={Link} to="/pendidikan">
          Pendidikan
        </Button>

        <Button color="inherit" component={Link} to="/pengalaman">
          Pengalaman
        </Button>

        <Button color="inherit" component={Link} to="/kontak">
          Kontak
        </Button>

      </Toolbar>
    </AppBar>
  );
}

export default Navbar;