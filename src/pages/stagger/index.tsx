
import { useEffect } from "react";
import gsap from "gsap";
import PageHeading from "../../components/pageHeading";

const Stagger = () => {

    useEffect(() => {
        const tl = gsap.timeline({
            yoyo: true,
            repeat: -1,
            repeatDelay: 0.5
        });

        tl.to(".box", {
            duration: 1,
            scale: 0.1,
            y: 60,
            ease: "power1.inOut",
            stagger: {
                grid: [5, 13],
                amount: 1.5,
                from: "center",
                axis: "x",
                ease: "power2.in",
            }
        });

       
    }, []);

    return (
        <main className="min-h-screen w-full bg-[#f8f7ff] flex flex-col items-center justify-center px-5 py-12">

            <PageHeading />

            <div className="w-full max-w-5xl flex flex-wrap justify-center items-center gap-3 mx-auto">
                {
                    new Array(64).fill(0).map((_, idx) => (
                        <div
                            key={idx}
                            className="box w-10 h-10 md:w-12 md:h-12 rounded-lg bg-lime-500"
                        ></div>
                    ))
                }
            </div>

        </main>
    );
};

export default Stagger;
