import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import styled from '@emotion/styled';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined';
import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout';
import SaveIcon from '@mui/icons-material/Save';
import Grid from '@mui/material/Grid';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';

import { useShoppingList } from '../providers/ShoppingListProvider'; 
import type { Status } from '../hooks/useLocalStorage';


const BoxCustom = styled(Box)({
    width: '290px',
    margin: '30px auto 20px'
});

const ListItemTextCustom = styled(ListItemText)({
    width: '90px', 
    overflow: 'hidden'
});

const IconListItemButtonCustom = styled(ListItemButton)({
    paddingRight: '0',
    width: '20px'
});

export default function CartList() {
    const {cartList, addProduct, deleteProduct} = useShoppingList();
    
    const onClickUpdate = (index: number, status: Status) => {
        cartList[index].status = status;
        addProduct(cartList[index]);
    };

    const onClickDelete = (id: string) => {
        deleteProduct(id);
    };

    return (
        <BoxCustom>
            <Grid container sx={{ color: 'text.primary' }}>
                <Grid size={2}>
                    <ShoppingCartCheckoutIcon/>
                </Grid>
                <Grid size={10}>
                    <Typography variant="subtitle1" gutterBottom>
                        Cart List
                    </Typography>
                </Grid>
            </Grid>
        
            <List>
                {cartList.map((value, index) => {
                    return (
                        <ListItem key={index} disablePadding>
                            {
                                value.productUrl !== '' ?
                                <ListItemButton component="a" href={value.productUrl} target="_blank">
                                    <ListItemTextCustom primary={value.productName}/>
                                </ListItemButton> :
                                <ListItemButton>
                                    <ListItemTextCustom primary={value.productName}/>
                                </ListItemButton>
                            }
                            <IconListItemButtonCustom 
                                onClick={() => onClickUpdate(index, '')}
                            >
                                <ShoppingBagIcon/>
                            </IconListItemButtonCustom>
                            <IconListItemButtonCustom 
                                onClick={() => onClickUpdate(index, 'history')}
                            >
                                <SaveIcon/>
                            </IconListItemButtonCustom>
                            <IconListItemButtonCustom 
                                onClick={() => onClickDelete(value.id)}
                            >
                                <DeleteOutlineIcon/>
                            </IconListItemButtonCustom>
                        </ListItem>
                    );
                })}
            </List>
        </BoxCustom>
    );
};
