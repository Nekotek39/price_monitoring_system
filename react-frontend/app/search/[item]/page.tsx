import NotFound from "@/components/not-found";
import Link from "next/dist/client/link";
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
// Item data function
async function SearchItem({ item }: { item: string }) {
        const generalResponse = await fetch(`http://127.0.0.1:8080/api/products/${item}`);
        const itemData = await generalResponse.json();
        if (itemData.length === 0) {
            return <NotFound />;
        }
        return (
            <>
                <div className="flex flex-col items-center justify-center p-4 m-4 ">
                    <h3 className="text-2xl font-bold mb-4">{itemData.name}</h3>
                    <p className="text-lg mb-2">Najniższa cena:  {itemData.lowestPrice}</p>
                </div>
                <Offers item={item} />
            </>
        );
}
// Separete offers 
async function Offers ({ item }: { item: string }) {
    const offersResponse = await fetch(`http://127.0.0.1:8080/api/products/${item}/offers`);
    const response = await offersResponse.json();
    const offers = response.offers.map((offerItem: JSON) => (
        <div key={offerItem.offerId} className="bg-neutral-300 rounded-md p-2 m-2 flex items-center justify-between">
            <div>
                <p className="text-lg font-bold">{offerItem.shopName} </p>
                <p className="text-sm">Cena: {offerItem.price} </p>
                {offerItem.shippingCost === 0 ? <p className="text-green-600 text-sm">Darmowa wysyłka</p> : <p>Koszt wysyłki: {offerItem.shippingCost}</p>}
            </div>
            <Link href={offerItem.url} target="_blank" rel="noopener noreferrer">
                <button className="bg-emerald-600 hover:bg-emerald-500 text-white p-2 rounded-md">Idź do sklepu</button>
            </Link>
        </div>
    ));
    return offers;
}