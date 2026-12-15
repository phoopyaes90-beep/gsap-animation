
import { useEffect } from "react";
import gsap from "gsap";
import PageHeading from "../../components/pageHeading";

const FirstAnimation = () => {
    useEffect(() => {
        const tl = gsap.timeline({ repeat: -1, yoyo: true });

        tl.fromTo(
            ".logo",
            { scale: 0.3 },
            {
                duration: 1.5,
                opacity: 1,
                scale: 1,
                ease: "bounce",
            }
        );

        tl.fromTo(
            ".circle",
            { opacity: 0, y: () => Math.random() * 400 - 200 },
            {
                duration: 1.5,
                opacity: 1,
                y: 0,
                ease: "bounce",
                stagger: {
                    each: 1,
                },
            }
        );

        tl.addLabel("circleOutro", "+=1");

        tl.to(
            ".circle",
            {
                opacity: 0,
                x: 300,
                ease: "power3.inOut",
                stagger: -0.25,
            },
            "circleOutro"
        );

        return () => {
            tl.kill();
        };
    }, []);

   
return (
    <main className="min-h-screen w-full bg-[#f8f7ff] flex flex-col items-center justify-center px-5 py-12">

        <PageHeading />

        <div className="flex flex-col md:flex-row items-center justify-center gap-8">

            <img
                src="/tweenmax.thumb.png.c849c5b56c6752e3f2276b82ee702625.png"
                className="w-32 h-32 logo object-contain"
                alt=""
            />

            <div className="flex items-center justify-center gap-5 flex-wrap">
                <div className="w-12 md:w-20 h-12 md:h-20 rounded-full outline outline-black circle bg-amber-500"></div>

                <div className="w-12 md:w-20 h-12 md:h-20 rounded-full outline outline-black circle bg-cyan-500"></div>

                <div className="w-12 md:w-20 h-12 md:h-20 rounded-full outline outline-black circle bg-emerald-500"></div>

                <div className="w-12 md:w-20 h-12 md:h-20 rounded-full outline outline-black circle bg-fuchsia-500"></div>

                <div className="w-12 md:w-20 h-12 md:h-20 rounded-full outline outline-black circle bg-lime-500"></div>
            </div>

        </div>
    </main>
);

};

export default FirstAnimation;
