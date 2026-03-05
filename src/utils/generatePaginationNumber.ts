interface Props {
    currentPage: number;
    totalPages: number
}

export const generatePagination = ({ currentPage, totalPages }: Props)=> {

    //Se muestra el total de páginas si son 7 páginas
    if(totalPages <= 7) {
        return Array.from({ length: totalPages }, (_,i)=> i +1);
    }

    //Si la página actual está entre las primeras 3 páginas
    //mostrar primeras 3, puntos suspensivos y las utlimas 2
    if(currentPage <= 3) {
        return [1,2,3, '...', totalPages -1, totalPages]
    }

    //Si la página actual está entre las últimas 3 páginas
    //mostrar las primeras 2 y las últimas 3
    if(currentPage >= totalPages -2) {
        return [1,2,'...', totalPages -2, totalPages -1, totalPages]
    }

    //Si la página esta en el medio
    //mostramos la primerta página, puntos suspensivos, página actual
    return [
        1,
        '...',
        currentPage -1,
        currentPage,
        currentPage +1,
        '...',
        totalPages
    ]
}   