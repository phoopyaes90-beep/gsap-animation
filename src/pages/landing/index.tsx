
import { Link } from "@tanstack/react-router"
import { useEffect } from "react"
import gsap from "gsap"
import PageHeading from "../../components/pageHeading"

const LandingPage = () => {

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline()

            tl.fromTo(
                ".nav-item",
                {
                    opacity: 0,
                    y: -200,
                },
                {
                    opacity: 1,
                    duration: 1.3,
                    delay: 0.3,
                    y: 0,
                    stagger: -0.25,
                    ease: "bounce",
                }
            )
        })

        return () => ctx.revert()
    }, [])

    return (
        <div className="min-h-screen bg-[#f8f7ff] flex flex-col items-center justify-center px-5">

            {/* Page Heading */}
            <PageHeading />

            {/* Navigation List */}
            <ul className="flex flex-col gap-4 w-full max-w-sm mx-auto">

                {navlists.map((nav, index) => (
                    <li
                        key={nav.href}
                        className={`nav-item group text-sm py-5 px-5 text-center rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${nav.color}`}
                    >
                        <Link
                            to={nav.href}
                            className="flex items-center justify-between"
                        >
                            <div className="flex items-center gap-4">

                                <span className="text-2xl font-bold opacity-40">
                                    0{index + 1}
                                </span>

                                <span className="text-base font-semibold">
                                    {nav.title}
                                </span>

                            </div>

                            <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">
                                →
                            </span>
                        </Link>
                    </li>
                ))}

            </ul>

        </div>
    )
}

export default LandingPage

const navlists = [
    {
        title: "First Animation",
        href: "/firstAnimation",
        color: "bg-orange-100 text-orange-700 border-orange-200 hover:bg-orange-200",
    },
    {
        title: "Control Callback",
        href: "/control-callback",
        color: "bg-purple-100 text-purple-700 border-purple-200 hover:bg-purple-200",
    },
    {
        title: "Stagger",
        href: "/stagger",
        color: "bg-lime-100 text-lime-700 border-lime-200 hover:bg-lime-200",
    },
]
