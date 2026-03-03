import {Header} from "../../components/Header.jsx";
import {Link} from "react-router-dom";

export function HomePage() {

    return (
        <>
            <title>Opportune</title>
            <div className="min-h-screen flex flex-col">
                <Header/>

                <main className="flex-1 flex items-center justify-center">
                    <div className="w-full max-w-3xl px-4 text-center">
                        <h1>Stop searching. Start working.</h1>
                        <Link to="/sign-in">
                            <button>
                                <a>Sign In</a>
                            </button>
                        </Link>
                    </div>
                </main>
            </div>
        </>
    );
}
