import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { Button, Fade } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useNavigate, useLocation } from "react-router-dom";



const Navbar = () => {
    const [anchorEl, setAnchorEl] = React.useState(null);
    const navigate = useNavigate();
    const location = useLocation();

    const handleOpenMenu = (event) => setAnchorEl(event.currentTarget);
    const handleCloseMenu = (path) => {
        setAnchorEl(null);
        if (path) navigate(path);
    };

    return (
        <AppBar
            position="sticky"
            sx={{
                backgroundColor: "#121212",
                backdropFilter: "blur(10px)",
                boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
                borderBottom: "1px solid rgba(255,255,255,0.1)",
            }}
        >
            <Toolbar sx={{ justifyContent: "space-between", px: { xs: 2, md: 4 } }}>
                {/* Left: App Logo */}
                <Typography
                    variant="h6"
                    component="div"
                    sx={{
                        fontWeight: 700,
                        color: "#1DB954",
                        textDecoration: "none",
                        cursor: "pointer",
                        fontFamily: "Poppins, sans-serif",
                    }}
                    onClick={() => navigate("/")}
                >
                    Spotify Pay Tracker
                </Typography>

                {/* Desktop Nav Links */}
                {/* <Box sx={{ display: { xs: "none", md: "flex" }, gap: 3 }}>
                    {pages.map((page) => (
                        <Button
                            key={page.name}
                            onClick={() => handleCloseMenu(page.path)}
                            sx={{
                                color:
                                    location.pathname === page.path ? "#1DB954" : "white",
                                fontWeight: 500,
                                letterSpacing: 0.5,
                                "&:hover": {
                                    color: "#1DB954",
                                    transform: "scale(1.05)",
                                    transition: "0.2s",
                                },
                            }}
                        >
                            {page.name}
                        </Button>
                    ))}
                </Box> */}

                {/* Mobile Hamburger (Right Side) */}
                {/* <Box sx={{ display: { xs: "flex", md: "none" } }}>
                    <IconButton
                        size="large"
                        edge="end"
                        color="inherit"
                        onClick={handleOpenMenu}
                    >
                        <MenuIcon />
                    </IconButton>

                    <Menu
                        anchorEl={anchorEl}
                        open={Boolean(anchorEl)}
                        onClose={() => handleCloseMenu()}
                        TransitionComponent={Fade}
                        PaperProps={{
                            sx: {
                                mt: 1.5,
                                backgroundColor: "#181818",
                                borderRadius: "12px",
                                border: "1px solid rgba(255,255,255,0.1)",
                                boxShadow: "0 4px 20px rgba(0,0,0,0.6)",
                                minWidth: 150,
                            },
                        }}
                        anchorOrigin={{
                            vertical: "bottom",
                            horizontal: "right",
                        }}
                        transformOrigin={{
                            vertical: "top",
                            horizontal: "right",
                        }}
                    >
                        {pages.map((page) => (
                            <MenuItem
                                key={page.name}
                                onClick={() => handleCloseMenu(page.path)}
                                sx={{
                                    color:
                                        location.pathname === page.path ? "#1DB954" : "white",
                                    fontFamily: "Poppins, sans-serif",
                                    "&:hover": {
                                        backgroundColor: "rgba(29,185,84,0.15)",
                                        color: "#1DB954",
                                    },
                                }}
                            >
                                {page.name}
                            </MenuItem>
                        ))}
                    </Menu>
                </Box> */}
            </Toolbar>
        </AppBar>
    );
};

export default Navbar;
