import React from "react";
import { FlipWords } from "@/components/ui/FlipWords";
import { BackgroundBeams } from "@/components/ui/background-beams";

export const WelcomePage: React.FC = () => {
    const words = ["IsTools Dashboard"];
    return (
        <>
            <div className="dashboard-content-wrapper max-h-screen -m-50 w-full rounded-md  relative flex flex-col items-center justify-center antialiased">
                <div className="flex items-center h-[calc(100vh-200px)]">
                    <div className="flex items-center gap-10 max-w-6xl w-full lg:flex-row flex-col z-10">
                        <div className="flex flex-col gap-5 pt-12 lg:pt-0 max-w-md lg:max-w-lg flex-1 lg:text-left text-center">
                            <h1 className="font-sans font-semibold text-4xl text-left lg:text-5xl leading-tight tracking-wide text-orange-500 m-0">
                                Welcome to <br />
                                <FlipWords words={words} className="text-orange-500" />
                            </h1>
                            <p className="font-sans font-normal text-base leading-tight tracking-wide text-text-gray-700 m-0 text-justify">
                                ACCESSTRADE is the largest CPA affiliate marketing network in Japan & Southeastern Asia operated by Interspace Co,.Ltd. since 2001 and now operating in Japan, Indonesia, Thailand, Vietnam, Singapore & Malaysia.
                                <br /><br />
                                The core value of ACCESSTRADE is the local network in each country connected with over 8,500 merchants and 550,000 publishers.
                            </p>
                        </div>
                        <div className="flex-shrink-0 animate-float">
                            <img
                                src="/dashboard-image.png"
                                alt="WELCOME ACCESSTRADE"
                                className="w-96 h-80 lg:w-[434px] lg:h-[400px] object-cover rounded-lg"
                            />
                        </div>
                    </div>
                </div>
            </div>
            <BackgroundBeams />
        </>
    );
};