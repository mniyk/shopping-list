import Box from '@mui/material/Box';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout';
import SaveIcon from '@mui/icons-material/Save';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined';
import styled from '@emotion/styled';

const BoxCustom = styled(Box)({
    width: '290px',
    margin: '40px auto 20px',
});

const AccordionCustom = styled(Accordion)({
    backgroundColor: '#DDD',
    margin: '20px 0 0 0'
});

export default function Help() {
    return (
        <BoxCustom>
            <AccordionCustom variant='outlined'>
                <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="panel1a-content"
                    id="panel1a-header"
                >
                    <Typography>Help Add Product</Typography>
                </AccordionSummary>
                <AccordionDetails>
                    <List>
                        <ListItem>
                            <ListItemText>01. Open Add Product Form</ListItemText>
                        </ListItem>
                        <ListItem>
                            <ListItemText>02. Enter Product Name</ListItemText>
                        </ListItem>
                        <ListItem>
                            <ListItemText>03. Enter the Product URL if you have one</ListItemText>
                        </ListItem>
                        <ListItem>
                            <ListItemText>04. Click the ADD</ListItemText>
                        </ListItem>
                    </List>
                </AccordionDetails>
            </AccordionCustom>
            <AccordionCustom variant='outlined'>
                <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="panel1a-content"
                    id="panel1a-header"
                >
                    <Typography>Help Icon</Typography>
                </AccordionSummary>
                <AccordionDetails>
                    <List>
                        <ListItem>
                            <ListItemText>Click <ShoppingBagIcon/> to go to Shopping List</ListItemText>
                        </ListItem>
                        <ListItem>
                            <ListItemText>Click <ShoppingCartCheckoutIcon/> to go to Cart List</ListItemText>
                        </ListItem>
                        <ListItem>
                            <ListItemText>Click <SaveIcon/> to go to History List</ListItemText>
                        </ListItem>
                        <ListItem>
                            <ListItemText>Click <DeleteOutlineIcon/> to localstrage data delete</ListItemText>
                        </ListItem>
                    </List>
                </AccordionDetails>
            </AccordionCustom>
            <AccordionCustom variant='outlined'>
                <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="panel1a-content"
                    id="panel1a-header"
                >
                    <Typography>Help Other</Typography>
                </AccordionSummary>
                <AccordionDetails>
                    <List>
                        <ListItem>
                            <ListItemText>Data is stored in localstorage</ListItemText>
                        </ListItem>
                        <ListItem>
                            <ListItemText>Click <DeleteOutlineIcon/> to delete data in localstrage</ListItemText>
                        </ListItem>
                    </List>
                </AccordionDetails>
            </AccordionCustom>
        </BoxCustom>
    )
};
