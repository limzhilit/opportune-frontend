import { Header } from "../../components/Header.jsx";
import { Link } from "react-router-dom";

export function OnBoardingPage() {

    return (
        <>
            <title>Opportune</title>
            <div className="min-h-screen flex flex-col">
                <Header />

                <main className="flex-1 flex items-center justify-center">
                    <div className="w-full max-w-md px-4 text-center">
                        <h1>You are</h1>
                        {/* Form */}
                        <form className="space-y-4">
                            {/* Sign In Button */}
                            <button
                                type="submit"
                                className="w-full"
                            >
                                Hiring
                            </button>

                            <Link to="/edit-jobseeker-profile">
                                <button
                                    type="submit"
                                    className="w-full"
                                >
                                    Jobseeking
                                </button>
                            </Link>
                        </form>


                    </div>
                </main>
            </div>
        </>
    );
}