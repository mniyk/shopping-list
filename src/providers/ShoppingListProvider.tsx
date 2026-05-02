import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

import { useLocalStorage } from '../hooks/useLocalStorage';
import type { Product, Status } from '../hooks/useLocalStorage';


type ShoppingListContextType = {
    shoppingList: Product[];
    cartList: Product[];
    historyList: Product[];
    addProduct: (data: Product) => void;
    deleteProduct: (id: string) => void;
};

const ShoppingListContext = createContext<ShoppingListContextType | undefined>(undefined);

export const useShoppingList = () => {
    const context = useContext(ShoppingListContext);
    if (!context) {
        throw new Error('useShoppingList must be used within ShoppingListProvider');
    }
    return context;
};

type Props = {
    children: ReactNode;
};

export default function ShoppingListProvider ({children}: Props) {
    const {getAllData, addData, deleteData} = useLocalStorage();

    const getDataStatus = (status: Status) => {
        return getAllData().filter(data => data.status === status);
    };

    const [shoppingList, setShoppingList] = useState<Product[]>(getDataStatus(''));
    const [cartList, setCartList] = useState<Product[]>(getDataStatus('cart'));
    const [historyList, setHistoryList] = useState<Product[]>(getDataStatus('history'));

    const addProduct = (data: Product) => {
        addData(data);

        setShoppingList(getDataStatus(''));
        setCartList(getDataStatus('cart'));
        setHistoryList(getDataStatus('history'));
    }

    const deleteProduct = (id: string) => {
        deleteData(id);

        setShoppingList(getDataStatus(''));
        setCartList(getDataStatus('cart'));
        setHistoryList(getDataStatus('history'));
    };

    return (
        <ShoppingListContext.Provider 
            value={{
                shoppingList, cartList, historyList, addProduct, deleteProduct}}
        >
            {children}
        </ShoppingListContext.Provider>
    )
};
