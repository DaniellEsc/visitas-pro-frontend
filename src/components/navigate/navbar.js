import { AppBar, Box, Button, IconButton, Toolbar, Typography } from "@mui/material";
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <Box sx={{ height: "64px", backgroundColor: "primary.main" }}>
            <AppBar position="static">
                <Toolbar>
                    <IconButton
                    size="large"
                    edge="start"
                    color="inherit"
                    aria-label="menu"
                    sx={{ mr: 2 }}
                    ></IconButton>
                    <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                    </Typography>
                    <Button color="inherit" component={Link} to="/visitas">Visitas</Button>
                    <Button color="inherit" component={Link} to="/clientes">Clientes</Button>
                    <Button color="inherit" component={Link} to="/empleados">Empleados</Button>
                    <Button color="inherit" component={Link} to="/servicios">Servicios</Button>

                </Toolbar>

            </AppBar>
        </Box>
    );
}

export default Navbar;