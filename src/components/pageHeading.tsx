
import { useEffect, useRef } from "react"
import gsap from "gsap"

const PageHeading = () => {
    const headingRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {

            const tl = gsap.timeline()

            tl.from(".heading-title", {
                opacity: 0,
                y: -50,
                duration: 1,
                ease: "power3.out",
            })
            .from(".heading-description", {
                opacity: 0,
                y: 20,
                duration: 0.8,
                ease: "power2.out",
            }, "-=0.5")

        }, headingRef)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={headingRef} className="text-center mb-10">

            <h1 className="heading-title text-4xl font-extrabold tracking-tight text-gray-800">
                GSAP <span className="text-orange-500">Animation</span>
            </h1>

            <p className="heading-description text-sm text-gray-500 mt-3">
                Explore creative animations
            </p>

        </div>
    )
}

export default PageHeading
