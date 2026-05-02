export type Status = '' | 'cart' | 'history';

export type Product = {
    id: string;
    productName: string;
    productUrl: string;
    createdAt: number;
    status: Status;
};

export const useLocalStorage = () => {
    const getAllData = (): Product[] => {
        let data: Product[] = [];

        Object.keys(localStorage).forEach((key) => {
            data.push(JSON.parse(localStorage.getItem(key) as string));
        });

        return data;
    };

    const addData = (data: Product) => {
        localStorage.setItem(data.id, JSON.stringify(data));
    };

    const deleteData = (id: string) => {
        localStorage.removeItem(id);
    };

    return {getAllData, addData, deleteData};
};
