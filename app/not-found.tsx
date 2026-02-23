import Link from "next/link";

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-surface-950 px-4 text-center">
            <h1 className="font-serif text-6xl md:text-8xl text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600 mb-6 drop-shadow-2xl">
                404
            </h1>
            <h2 className="font-serif text-2xl md:text-3xl text-white mb-4">
                Lost in Luxury?
            </h2>
            <p className="text-surface-300 max-w-md mx-auto mb-8 leading-relaxed">
                The page you are looking for seems to have vanished into the exclusive corridors of Denver Inn Spa.
            </p>
            <Link
                href="/"
                className="px-8 py-3 bg-gradient-to-r from-primary-500 to-primary-700 text-white rounded-2xl font-bold uppercase tracking-widest text-sm hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] transition-all duration-300 transform hover:scale-105"
            >
                Return to Homepage
            </Link>
        </div>
    );
}
