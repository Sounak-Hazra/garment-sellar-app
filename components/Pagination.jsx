"use client";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { useRouter, useSearchParams } from "next/navigation";

export function PaginationComponent({limit = 10}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentPage = Number(searchParams.get("skip")) || 1;

  const goToPage = (page) => {
    router.push(`?skip=${page}&limit=${limit}`);
  };

  const startPage = Math.max(currentPage - 1, 1);
  const pages = [startPage, startPage + 1, startPage + 2];

  return (
    <div className="flex justify-center items-center ">
      <Pagination className="w-full max-w-md">
        <PaginationContent className="flex flex-wrap justify-center gap-2">
          <PaginationItem>
            <PaginationPrevious
              href="#"
              onClick={(e) => {
                e.preventDefault();
                goToPage(Math.max(currentPage - 1, 1));
              }}
              className="px-3 py-2 rounded-md text-sm bg-gray-200 hover:bg-primary hover:text-white transition"
            />
          </PaginationItem>

          {/* Show first page and ellipsis if necessary */}
          {startPage > 1 && (
            <>
              <PaginationItem>
                <PaginationLink
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    goToPage(1);
                  }}
                  className="px-3 py-2 rounded-md text-sm hover:bg-primary hover:text-white transition"
                >
                  1
                </PaginationLink>
              </PaginationItem>
              {startPage > 2 && (
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
              )}
            </>
          )}

          {pages.map((page) => (
            <PaginationItem key={page}>
              <PaginationLink
                href="#"
                isActive={page === currentPage}
                onClick={(e) => {
                  e.preventDefault();
                  goToPage(page);
                }}
                className={`px-3 py-2 rounded-md text-sm transition ${
                  page === currentPage
                    ? "bg-primary text-white"
                    : "hover:bg-primary hover:text-white"
                }`}
              >
                {page}
              </PaginationLink>
            </PaginationItem>
          ))}

          <PaginationItem>
            <PaginationNext
              href="#"
              onClick={(e) => {
                e.preventDefault();
                goToPage(currentPage + 1);
              }}
              className="px-3 py-2 rounded-md text-sm bg-gray-200 hover:bg-primary hover:text-white transition"
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
