import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import styled from '@emotion/styled';
import { useLocation } from 'react-router-dom';


const AppBarCustom = styled(AppBar)({
    backgroundColor: '#5A8F7B',
    borderRadius: '5px'
});

export default function Header() {
    const location = useLocation();

    return (
        <AppBarCustom position='static' elevation={0}>
            <Toolbar>
                <Typography variant='h5' component='div' sx={{ flexGrow: 1 }}>
                    Shopping List
                </Typography>
                {
                    location.pathname === '/' ? 
                    <Button color="inherit" href='/help'>HELP</Button> :
                    <Button color="inherit" href='/'>HOME</Button>
                }
            </Toolbar>
        </AppBarCustom>
    );
}
