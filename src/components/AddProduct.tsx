
import { useState } from 'react';
import type { ChangeEvent } from 'react';
import Box from '@mui/material/Box';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import styled from '@emotion/styled';
import { v4 } from 'uuid';

import { useShoppingList } from '../providers/ShoppingListProvider'; 


const AccordionCustom = styled(Accordion)({
    backgroundColor: '#DDD'
});

const TextFieldCustom = styled(TextField)({
    width: '100%',
    margin: '20px 0 0 0',
    backgroundColor: '#FFF'
});

const ButtonCustom = styled(Button)({
    width: '100%',
    height: '40px',
    margin: '20px 0 5px 0',
});

export default function AddProduct() {
    const [productName, setProductName] = useState('');
    const [productUrl, setProductUrl] = useState('');
    const [isBlank, setIsBlank] = useState(false);
    const [isInvalidUrl, setIsInvalidUrl] = useState(false);
    const {addProduct} = useShoppingList();

    const isValidUrl = (url: string) => {
        if (url.trim() === '') return true;
        try {
            const parsed = new URL(url);
            return parsed.protocol === 'http:' || parsed.protocol === 'https:';
        } catch {
            return false;
        }
    };

    const onChangeProductName = (event: ChangeEvent<HTMLInputElement>) => {
        setProductName(event.target.value);
    };

    const onChangeProductUrl = (event: ChangeEvent<HTMLInputElement>) => {
        setProductUrl(event.target.value);
        setIsInvalidUrl(!isValidUrl(event.target.value));
    };

    const onCLick = () => {
        if (productName.trim() === '') {
            setIsBlank(true);
            return;
        }
        if (!isValidUrl(productUrl)) {
            setIsInvalidUrl(true);
            return;
        }

        addProduct({
            id: v4(),
            productName: productName,
            productUrl: productUrl,
            createdAt: Date.now(),
            status: ''
        });

        setIsBlank(false);
        setIsInvalidUrl(false);
        setProductName('');
        setProductUrl('');
    };

    return (
        <Box 
            component='form' 
            noValidate 
            autoComplete='off'
            sx={{
                width: '290px',
                margin: '40px auto 20px',
            }}
        >
            <AccordionCustom variant='outlined'>
                <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="panel1a-content"
                    id="panel1a-header"
                >
                    <Typography>Add Product</Typography>
                </AccordionSummary>
                <AccordionDetails>
                    {isBlank &&
                        <Typography color='error'>
                            Product Name is blank
                        </Typography>
                    }
                    <TextFieldCustom
                        label='Product Name'
                        variant='outlined'
                        onChange={onChangeProductName}
                        value={productName}
                    />
                    <TextFieldCustom
                        label='Product URL'
                        variant='outlined'
                        onChange={onChangeProductUrl}
                        value={productUrl}
                        error={isInvalidUrl}
                        helperText={isInvalidUrl ? 'http:// または https:// で始まる有効なURLを入力してください' : ''}
                    />
                    <ButtonCustom variant='outlined' onClick={onCLick}>
                        Add
                    </ButtonCustom>
                </AccordionDetails>
            </AccordionCustom>
        </Box>
    );
}
