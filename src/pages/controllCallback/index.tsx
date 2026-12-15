
import { useEffect } from "react"
import gsap from "gsap"
import PageHeading from "../../components/pageHeading"

const ControlCallback = () => {

    useEffect(() => {
        const ctx = gsap.context(() => {

            gsap.set(".information", { yPercent: 100 })

            gsap.utils.toArray<HTMLElement>(".Container").forEach((container) => {

                const tl = gsap.timeline({ paused: true })

                const info = container.querySelector(".information")
                const silhouette = container.querySelector(".silhouette .cover")

                tl.to(info, { yPercent: 0 })
                    .to(silhouette, { opacity: 0 }, 0)

                container.addEventListener("mouseenter", () => {
                    tl.timeScale(1).play()
                })

                container.addEventListener("mouseleave", () => {
                    tl.timeScale(2).reverse()
                })

            })

        })

        return () => ctx.revert()
    }, [])

    return (
        <div className="min-h-screen bg-[#f8f7ff] px-5 py-12">

            {/* Page Heading */}
            <PageHeading />

            {/* Pokemon Cards */}
            <main className="w-full max-w-3xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-7 justify-items-center">

                {/* Bulbasaur */}
                <div className="Container">
                    <div className="silhouette" id="Bulbasaur">
                        <div className="cover"></div>
                    </div>

                    <div className="w-44 h-56 border border-green-200 overflow-hidden relative rounded-xl shadow-sm flex items-center justify-center bg-green-50">
                        <h1 className="text-2xl font-bold text-green-700">Who</h1>

                        <div className="information absolute top-0 left-0 w-full h-full border-y-8 border-green-400 rounded-xl bg-white">
                            <h1 className="text-lg text-center py-2 border-b-2 border-dashed border-green-400 text-green-700 font-bold">
                                Bulbasaur
                            </h1>

                            <div className="p-2 text-sm leading-tight text-gray-600">
                                <p>
                                    Bulbasaur can be seen napping in bright sunlight.
                                    There is a seed on its back. By soaking up the
                                    sun's rays, the seed grows progressively larger.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Charmander */}
                <div className="Container">
                    <div className="silhouette" id="Charmander">
                        <div className="cover"></div>
                    </div>

                    <div className="w-44 h-56 border border-orange-200 overflow-hidden relative rounded-xl shadow-sm flex items-center justify-center bg-orange-50">
                        <h1 className="text-2xl font-bold text-orange-700">Who</h1>

                        <div className="information absolute top-0 left-0 w-full h-full border-y-8 border-orange-400 rounded-xl bg-white">
                            <h1 className="text-lg text-center py-2 border-b-2 border-dashed border-orange-400 text-orange-700 font-bold">
                                Charmander
                            </h1>

                            <div className="p-2 text-sm leading-tight text-gray-600">
                                <p>
                                    Charmander is a Fire-type Pokémon.
                                    The flame on its tail shows its life energy.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Squirtle */}
                <div className="Container">
                    <div className="silhouette" id="Squirtle">
                        <div className="cover"></div>
                    </div>

                    <div className="w-44 h-56 border border-blue-200 overflow-hidden relative rounded-xl shadow-sm flex items-center justify-center bg-blue-50">
                        <h1 className="text-2xl font-bold text-blue-700">Who</h1>

                        <div className="information absolute top-0 left-0 w-full h-full border-y-8 border-blue-400 rounded-xl bg-white">
                            <h1 className="text-lg text-center py-2 border-b-2 border-dashed border-blue-400 text-blue-700 font-bold">
                                Squirtle
                            </h1>

                            <div className="p-2 text-sm leading-tight text-gray-600">
                                <p>
                                    Squirtle is a Water-type Pokémon.
                                    It hides inside its shell when it feels threatened.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

            </main>
        </div>
    )
}

export default ControlCallback
