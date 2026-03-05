'use client'

import { generatePagination } from "@/src/utils/generatePaginationNumber";
import { usePathname, useSearchParams } from "next/navigation";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "../../ui/pagination";

interface Props {
  totalPages: number;
}

export function PaginationComponent({ totalPages }: Props) {  
  
  const pathname = usePathname()
  const searchParams = useSearchParams();
  const pageString = searchParams.get('page') ?? 1;
  const currentPage = isNaN( +pageString ) ? 1 : +pageString;

  const allPages = generatePagination({currentPage, totalPages})
  
  const createPageUrl = (pageNumber: number | string)=> {
    const params = new URLSearchParams( searchParams );
    if(pageNumber === '...')      return `${pathname}?${params.toString()}`
    if(+pageNumber <= 0)          return `${pathname}` 
    if(+pageNumber > totalPages)  return `${pathname}?${params.toString()}`
    
    params.set('page', pageNumber.toString());
    return `${pathname}?${params.toString()}`
  }


  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href={createPageUrl( currentPage - 1 )} />
        </PaginationItem>

        {
          allPages.map((pageItem, index)=> (
          <PaginationItem key={pageItem + '-' + index}>
            <PaginationLink isActive={currentPage === pageItem} href={createPageUrl( pageItem)}>
              {pageItem}
            </PaginationLink>
          </PaginationItem>
          ))
        }

        <PaginationItem>
          <PaginationNext href={createPageUrl( currentPage + 1 )} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
