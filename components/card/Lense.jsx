/* eslint-disable @next/next/no-img-element */

"use client";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Lens } from "../magicui/lens";
import imageLoader from "@/lib/image/imageLoader";

export function LensComponent({ src }) {
    return (
        <Card className="relative max-w-md shadow-none">
            <CardHeader>
                <Lens
                    zoomFactor={2}
                    lensSize={150}
                    isStatic={false}
                    ariaLabel="Zoom Area"
                >
                    <img
                        // loader={imageLoader}
                        src={src}
                        alt="Product Image"
                        // fill
                        // quality={30}
                        // priority
                        className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                    />
                </Lens>
            </CardHeader>
            <CardContent>
                <CardTitle className="text-2xl">Your next camp</CardTitle>
                <CardDescription>
                    See our latest and best camp destinations all across the five
                    continents of the globe.
                </CardDescription>
            </CardContent>
            <CardFooter className="space-x-4">
                <Button>Let&apos;s go</Button>
                <Button variant="secondary">Another time</Button>
            </CardFooter>
        </Card>
    );
}
