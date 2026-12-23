import Link from "next/link";
import { Suspense } from "react";
import NotFound from "@/components/not-found";

export const instant = false; // Prevents Next.js from pre-rendering this at build.

export default async function Results({ searchParams }: { searchParams: Promise<{ q: string }> }) {
    const { q: query } = await searchParams;
    return (
        <Suspense fallback={<div>Fetching Data...</div>}>
            <div>
                <ResultsContent query={query} />
            </div>
        </Suspense>
    );
}
async function ResultsContent({ query }: { query: string }) {
        const response = await fetch(`http://127.0.0.1:8080/api/products?q=${query}`);
        const queryData = await response.json();
        if (queryData.length === 0 || queryData === null || queryData.length === undefined) {
            return <NotFound />;   
        }
        return (
            queryData.map((queryItem: JSON) => (
                <div key={queryItem.id} className="bg-neutral-300 rounded-md p-4 m-4 ">
                    <Link href={`/search/${queryItem.id}`}>
                        <h2 className="text-lg font-bold mb-4">{queryItem.name}</h2>
                    </Link>
                </div>
            ))
        );
}   