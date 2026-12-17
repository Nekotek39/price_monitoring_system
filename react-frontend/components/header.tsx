import Link from "next/link";
export default function Header() {
    return (
        <header>
            This is the header
            <nav>
                <Link 
                href="/"
                key="home-link"
                className="">
                    <p>Home</p>
                </Link>
                <Link
                href="/search"
                key="search-link"
                className="">
                    <p>Search</p>
                </Link>
            </nav>
        </header>
    );
}