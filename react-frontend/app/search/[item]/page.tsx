import NotFound from "@/components/not-found";
import { Suspense } from "react";

type ItemProps = {
    params: Promise<{item: string}>;
};
export const instant = false; // Prevents Next.js from pre-rendering this at build.
export default async function DisplayItem({params} : ItemProps) {
    const { item: itemId } = await params;
    return (
        <Suspense fallback={<div>Fetching Data...</div>}>
            <div>
                <SearchItem item={itemId} />
            </div>
        </Suspense>
    );
};
async function SearchItem({ item }: { item: string }) {
        const response = await fetch(`http://127.0.0.1:8080/api/products/${item}`);
        const itemData = await response.json();
        if (itemData.length === 0) {
            return <NotFound />;
        }
        return (
            <div className="flex flex-col items-center justify-center">
                <h1 className="text-2xl font-bold mb-4">{itemData.name}</h1>
                <p className="text-lg mb-2">Price:  {itemData.lowestPrice}</p>
                <p className="text-lg mb-2">Model:  {itemData.model}</p>
                <p className="text-lg mb-2">Category:  {itemData.category}</p>
            </div>
        );
}