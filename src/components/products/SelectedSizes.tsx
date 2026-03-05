import type { ValidSizes } from "@/src/interfaces/product-interfaces";
import type { Dispatch, SetStateAction } from "react";


interface Props {
    selectedSize?: ValidSizes;
    sizesAvailable: ValidSizes[];
    setSize: Dispatch<SetStateAction<ValidSizes | undefined>>
}

export default function SelectedSizes({ selectedSize, sizesAvailable, setSize }: Props) {
  return (
    <div className="flex gap-x-2">
        {
            sizesAvailable.map((size)=> (
                <button 
                    key={size} 
                    className={`hover:bg-black font-bold hover:text-white transition-all ease-in duration-300 rounded-lg border size-10 cursor-pointer
                        ${selectedSize === size && 'bg-black text-white'}
                    `}
                    onClick={()=> setSize(size)}
                >
                    {size}
                </button>
            ))
        }
    </div>
  )
}
