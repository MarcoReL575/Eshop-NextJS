'use client'
import { MinusCircleIcon, PlusCircleIcon } from "lucide-react";

interface Props {
    maxQuantity?: number;
    qunatity: number
    onQuantityChanged: ( value: number ) => void; 
}

export default function QuantitySelector({ maxQuantity, onQuantityChanged, qunatity }: Props) {
    
    const handleAddItem = (value: number)=> {
        if ( qunatity + value < 1 ) return;
        onQuantityChanged(qunatity + value)
        console.log(qunatity)
    }


  return (
    <section className="flex gap-x-4 items-center">
        <button className=" cursor-pointer" onClick={()=> handleAddItem(-1)}>
            <MinusCircleIcon />
        </button>
        <span>{qunatity}</span>
        <button className="cursor-pointer" onClick={()=> handleAddItem(+1)}>
            <PlusCircleIcon />
        </button>
    </section>
  )
}
