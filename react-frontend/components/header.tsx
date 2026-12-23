import Link from "next/link";
export default function Header() {
    return (
        <header className="bg-neutral-700 text-lg rounded-md text-white flex py-4 px-8">
            
            <nav className="flex items-center justify-between w-full">
                <div>
                    <span className="font-bold">Price Monitor</span>
                </div>
                <div>
                    <Link href="/" key="home-link" className="text-white hover:text-gray-300">
                        <p>Home</p>
                    </Link>
                </div>
            </nav>
        </header>
    );
}