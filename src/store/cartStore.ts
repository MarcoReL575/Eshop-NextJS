
import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import type { CartProduct } from '../interfaces/product-interfaces'

interface cartState {
    cart: CartProduct[];
    getTotalITems: ()=> number;
    getSummaryInformation: () => { subtotal: number; total: number; itemsInCart: number; impuesto: number}
    updateQuantity : (product: CartProduct, quantity: number)=> void;
    addProduct: (product: CartProduct)=> void;
    deleteProductInCart: (product: CartProduct)=> void;
    resetCart: ()=> void
}

export const useCartStore = create<cartState>()(
  devtools(
    persist(
      (set, get) => ({
        cart: [],
        
        getTotalITems: ()=> {
            const { cart } = get()
            return cart.reduce( (total, item)=> total + item.qunatity, 0 )
        },

        getSummaryInformation: ()=> {
            const { cart } = get();
            const subtotal = cart.reduce( (total, item)=> total + (item.price*item.qunatity), 0 )
            const impuesto = subtotal * 0.16;
            const total = subtotal + impuesto;
            const itemsInCart = cart.reduce( (total, item)=> total + item.qunatity, 0 );

            return {
                subtotal, total, itemsInCart, impuesto
            }
        },

        updateQuantity: (product, quantity)=> {
           const { cart } = get();
            const updatedCartProducts = cart.map((item) => {
            if (item.id === product.id && item.size === product.size) {
                return { ...item, qunatity: quantity };
            }
            return item;
            });

            set({ cart: updatedCartProducts });
        },


        addProduct: ( product )=> {
            const { cart } = get();
            const productInCart = cart.some((item)=> item.id === product.id && item.size === product.size);
            if(!productInCart) {
                set({cart: [...cart, product]  });
                return;
            }

            const updateCartPoducts = cart.map((item)=> {
                if(item.id === product.id && item.size === product.size){
                    return {
                        ...item,
                        qunatity: item.qunatity + product.qunatity
                    }
                }
                return item
            })
            set({ cart: updateCartPoducts });
        },

        deleteProductInCart: (product) =>{
           const currentCart = get().cart;
           const updatedCart = currentCart.filter((item)=> item.id !== product.id || item.size !== product.size);
           set({ cart: updatedCart });
        },

        resetCart: ()=> set({ cart: [] }),

      }),
      { name: 'cartEshop' },
    ),
  ),
)
