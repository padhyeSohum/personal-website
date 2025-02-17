export default function Home() {
    const fName = "Sohum".split('');
    const lName = "Padhye".split('');

    return (
        <div className="flex flex-col place-items-center overflow-hidden">
            {/* <div className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl 2xl:text-9xl font-bold">Sohum Padhye</div> */}
            <div className="w-full h-screen flex flex-col justify-center font-bold text-8xl text-red-300">
                <div className="w-[200vw] animate-conveyor flex">
                    <div className="flex w-1/3 justify-evenly">
                        {fName.map((char, i) => <div key={i}>{char}</div>)}
                    </div>
                    <div className="w-1/3"></div>
                    <div className="flex w-1/3 justify-evenly">
                        {lName.map((char, i) => <div key={i}>{char}</div>)}
                    </div>
                </div>
                <div className="w-full h-16 bg-gray-50"></div>
                <div className="rotate-180">
                    <div className="w-[200vw] animate-conveyor flex">
                        <div className="flex w-1/3 justify-evenly">
                            {lName.map((char, i) => <div key={i}>{char}</div>)}
                        </div>
                        <div className="w-1/3"></div>
                        <div className="flex w-1/3 justify-evenly">
                            {fName.map((char, i) => <div key={i}>{char}</div>)}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}