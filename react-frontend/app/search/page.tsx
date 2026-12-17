import Link from "next/link";
import { Suspense } from "react";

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
// Function has to be separeted from main component because of suspense.
async function ResultsContent({ query }: { query: string }) {
        const response = await fetch(`http://127.0.0.1:8080/api/products?q=${query}`);
        const queryData = await response.json();
        return (
            queryData.map((queryItem: JSON) => (
                <div key={queryItem.id}>
                    <Link href={`/search/${queryItem.id}`}>
                        <h1 className="text-2xl font-bold mb-4">{queryItem.name}</h1>
                    </Link>
                </div>
            ))
        );
}   