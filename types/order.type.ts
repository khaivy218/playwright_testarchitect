import { Product } from "./product.type";

export type Order = {
    ordernumber: string;
    products: Product[];
}