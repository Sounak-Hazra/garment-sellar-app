"use client"
import React, { useEffect, useState } from 'react'
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PackageOpen, Pencil, Trash } from "lucide-react";
import Image from 'next/image';
import imageLoader from '@/lib/image/imageLoader';
import { cn } from '@/lib/utils';
import { Command, CommandInput, CommandList, CommandEmpty, CommandItem, CommandGroup } from "@/components/ui/command"


const page = () => {

    const [initialProducts, setInitialProducts] = useState([])
    const [filteredProducts, setFilteredProducts] = useState([])
    const [skuIds, setSkuIds] = useState([])
    const [query, setQuery] = useState("")
    const [open, setOpen] = useState(false)


    const filterProducts = () => {
        if (!query) {
            setFilteredProducts(initialProducts);
            return;
        }

        setFilteredProducts(
            initialProducts.filter((product) =>
                product.skuId.toLowerCase().includes(query.toLowerCase())
            )
        );
    }


    const getSkuIds = async () => {
        try {
            const response = await fetch('/api/getAllSkuIds', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error('Failed to fetch SKU IDs');
            }

            const data = await response.json();
            setSkuIds(data.skuIds);
        } catch (error) {
            console.error(error);
        }
    };

    const getProductDetails = async () => {
        try {
            const response = await fetch(`/api/getProducts?limit=99999`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error('Failed to fetch product details');
            }

            const data = await response.json();
            setInitialProducts(data.products);
        } catch (error) {
            console.error(error);
        }
    };


    useEffect(() => {
        getSkuIds();
        getProductDetails();
    }, []);

    useEffect(() => {
        filterProducts()
    }, [query, initialProducts]);

    return (
        <div className="w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Product Catalog</h1>
            <div className="relative w-full max-w-md mb-6">
        <Command className="rounded-lg border shadow-sm hover:shadow-md transition-shadow">
            <div className="relative">
                <CommandInput
                    placeholder="Search by SKU..."
                    value={query}
                    onValueChange={(val) => setQuery(val)}
                            onFocus={() => setOpen(true)}
                            onBlur={(e) => { e.stopPropagation(); setTimeout(() => setOpen(false), 300); }}
                    className="w-full py-2 px-4 rounded-lg focus:ring-0 focus:outline-none"
                />
            </div>
            
            {open && (
                <CommandList className="absolute top-full w-full mt-1 bg-white border rounded-md shadow-lg z-50">
                    <CommandGroup className="max-h-60 overflow-y-auto">
                        {skuIds.length > 0 ? (
                            skuIds.map((item) => (
                                <CommandItem
                                    key={item._id}
                                    value={item.skuId}
                                    onSelect={() => {
                                        setQuery(item.skuId);
                                        setOpen(false);
                                    }}
                                    className="px-4 py-2 text-sm cursor-pointer hover:bg-gray-50 transition-colors"
                                >
                                    <span className="font-mono">{item.skuId}</span>
                                </CommandItem>
                            ))
                        ) : (
                            <CommandEmpty className="px-4 py-2 text-gray-500 text-sm">
                                No matching SKUs found
                            </CommandEmpty>
                        )}
                    </CommandGroup>
                </CommandList>
            )}
        </Command>
    </div>

            {filteredProducts?.length > 0 ? (
                <div className="grid gap-6 grid-cols-[repeat(auto-fill,minmax(230px,1fr))] ">
                    {filteredProducts.map((product) => (
                        <Card key={product._id} className="rounded-xl shadow-lg !py-0 hover:shadow-xl transition-shadow">
                            <div className="relative w-full aspect-[4/5]">
                                <Image
                                    loader={imageLoader}
                                    src={product.images[0]}
                                    alt={product.title}
                                    className="w-full h-full object-cover rounded-t-xl"
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />
                            </div>
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <h2 className="text-lg font-semibold text-gray-900 truncate">{product.title}</h2>
                                    <Badge variant="outline" className="text-xs font-medium uppercase tracking-wide">
                                        {product.category}
                                    </Badge>
                                </div>

                                <div className="space-y-3 text-sm text-gray-600">
                                    <div className="flex justify-between items-center">
                                        <span className="font-medium text-gray-900">Price:</span>
                                        <div className="text-right">
                                            <span className="text-lg font-bold text-gray-900">₹{product.price}</span>
                                            {product.mrp && (
                                                <span className="ml-2 text-sm text-gray-500 line-through">₹{product.mrp}</span>
                                            )}
                                        </div>
                                    </div>

                                    {product.off > 0 && (
                                        <div className="flex justify-between">
                                            <span className="font-medium text-gray-900">Discount:</span>
                                            <span className="text-emerald-600 font-medium">{product.off}% OFF</span>
                                        </div>
                                    )}

                                    <div className="flex justify-between">
                                        <span className="font-medium text-gray-900">Stock:</span>
                                        <span className={cn("font-medium",
                                            product.stock > 10 ? "text-gray-900" : "text-rose-600")}>
                                            {product.stock} units
                                        </span>
                                    </div>

                                    <div className="border-t pt-3 space-y-2">
                                        <div className="flex justify-between">
                                            <span className="font-medium text-gray-900">Available Sizes:</span>
                                            <span className="text-gray-600">{product.sizes.join(", ")}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="font-medium text-gray-900">Colors:</span>
                                            <span className="text-gray-600">{product.colors.join(", ")}</span>
                                        </div>
                                    </div>

                                    <div className="flex justify-between items-center pt-2">
                                        <span className="font-medium text-gray-900">SKU:</span>
                                        <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">
                                            {product.skuId}
                                        </span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center h-[60vh] text-center">
                    <PackageOpen className="h-12 w-12 text-gray-400 mb-4" />
                    <p className="text-lg text-gray-500 font-medium">
                        No products available. Start adding products to your catalog.
                    </p>
                </div>
            )}
        </div>
    )
}

export default page