import * as z from "zod";

export interface Product {
    id: string;
    description: string;
    images?: string[];
    inStock: number;
    price: number;
    sizes: ValidSizes[];
    slug: string;
    tags: string[];
    title: string;
    type?: ValidTypes;
    gender: 'men'|'women'|'kid'|'unisex';
    productImages?: productImages[];
}

export interface ProductProps {
    id: string;
    description: string;
    images?: string[];
    inStock: number;
    price: number;
    sizes: ValidSizes[];
    slug: string;
    tags: string[];
    title: string;
    type?: ValidTypes;
    gender: 'men'|'women'|'kid'|'unisex';
}

export type ValidSizes = 'XS'|'S'|'M'|'L'|'XL'|'XXL'|'XXXL';
type ValidTypes = 'shirts'|'pants'|'hoodies'|'hats';

export interface CartProduct {
    id: string;
    slug: string;
    image: string;
    qunatity: number;
    title: string;
    size: ValidSizes;
    price: number;
}

type roleUser= 'user'|'admin'|'moderator'

export interface ProfileUser {
    id: string;
    email: string;
    username: string;
    role: roleUser;
    updated_at: string;
}

export interface orderSchemaPops {
    price: number;
    quantity: number;
    size: ValidSizes;
    product: {
        title: string,
        slug: string,
        productImages: []
    }[];
}

export interface productImages {
    id: number;
    url: string;
}