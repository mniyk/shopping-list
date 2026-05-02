import AddProduct from './AddProduct';
import CartList from './CartList';
import HistoryList from './HistoryList';
import ShoppingList from './ShoppingList';
import ShoppingListProvider from '../providers/ShoppingListProvider';


export default function Home() {
    return (
        <ShoppingListProvider>
            <AddProduct/>
            <ShoppingList/>
            <CartList/>
            <HistoryList/>
        </ShoppingListProvider>
    );
}
