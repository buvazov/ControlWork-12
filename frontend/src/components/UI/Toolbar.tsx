import {AppBar, styled, Toolbar, Typography, Button, Box, Container, Avatar, MenuItem, Menu} from "@mui/material";
import {Link, NavLink} from "react-router-dom";
import {useSelector} from "react-redux";
import {selectUser} from "../../features/user/usersSlice.ts";
import {useAppDispatch} from "../../app/hooks.ts";
import {logout} from "../../features/user/usersThunk.ts";
import {useState} from "react";

const AppToolbar = () => {
    const dispatch = useAppDispatch();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const user = useSelector(selectUser);

    const StyledLink = styled(Link)({
        color: "inherit",
        textDecoration: "none",
        '&:hover': {
            color: "inherit"
        }
    });

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        dispatch(logout());
    };

    return (
        <AppBar position="sticky" sx={{mb: 2, boxShadow: 2}}>
            <Container maxWidth="xl">
                <Toolbar sx={{justifyContent: "space-between"}}>
                    <Typography variant="h6" component="div">
                        <StyledLink to={'/'}>Cocktails App</StyledLink>
                    </Typography>
                    <Box>
                        {!user && (
                            <>
                                <Button component={NavLink} to={'/register'} color="inherit">
                                    Sign Up
                                </Button>
                                <Button component={NavLink} to={'/login'} color="inherit">
                                    Sign In
                                </Button>
                            </>
                        )}
                        {user && (
                            <Box sx={{display: "flex", alignItems: "center", gap: 2, ms: 4}}>
                                <Avatar
                                    alt={user.displayName}
                                    src={user.avatar}
                                    sx={{width: 40, height: 40}}
                                />
                                <Typography variant="subtitle1" sx={{
                                    fontWeight: 500,
                                    fontSize: "1.1rem"
                                }}>Welcome {user.displayName}!</Typography>
                                <Button
                                    color="inherit"
                                    onClick={(e) => setAnchorEl(e.currentTarget)}
                                    sx={{fontWeight: "bold"}}
                                >
                                    MENU
                                </Button>
                                <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
                                    <MenuItem component={NavLink} to={'/add-cocktail'} color="inherit" onClick={handleClose}>Add cocktail</MenuItem>
                                    <MenuItem onClick={() => {handleLogout(); handleClose();}}>Logout</MenuItem>
                                </Menu>
                            </Box>
                        )}
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
};

export default AppToolbar;