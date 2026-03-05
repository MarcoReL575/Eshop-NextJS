import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col-reverse md:flex-row h-200 w-full justify-center items-center align-middle">

        <div className="text-center px-5 mx-5">
            <h1 className="text-6xl font-semibold">404 Not Found</h1>
            <p className="font-semibold text-xl">Whoops! Lo sentimos mucho</p>
            <p className="font-light">
                <span>Puedes regresar al </span>
                <Link href='/' className="transition-all duration-300 ease-in hover:border-b ">
                    Inicio
                </Link>
            </p>
        </div>

        <div className=" px-5 mx-5">
            <Image
                src='/imgs/starman_750x750.png'
                alt="Starman"
                className="p-5 sm:p-0"
                width={550}
                height={550}
            />


        </div>
    </div>
  )
}
