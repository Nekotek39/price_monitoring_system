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
            </nav>
        </header>
    );
}