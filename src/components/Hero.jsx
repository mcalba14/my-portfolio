import myImg from '../assets/mdea.jpeg'
import reactLogo from '../assets/react.svg'

export default function Hero() { 
    return (
        <section className='relative w-full mt-3 grid place-items-center'>
            <div className="absolute -top-70 right-1/2 -z-10 size-[116vw] translate-x-1/2 rounded-full bg-linear-to-tl from-indigo-200 to-transparent min-[500px]:size-140 opacity-30" aria-hidden="true"></div>

            <div className="absolute -top-70 right-1/2 -z-9 size-[116vw] translate-x-1/2 rounded-full bg-linear-to-tl from-[#D0D6ED]/60 to-transparent min-[500px]:size-140 opacity-30" aria-hidden="true"></div>

            <div className="absolute -top-70 right-1/2 -z-8 size-[116vw] translate-x-1/2 rounded-full bg-white/40 blur-3xl min-[500px]:size-140" aria-hidden="true"></div>

            <img src={ myImg } alt="Mc Denver Alba" className="size-32 rounded-full object-cover transition-all duration-300" width="auto" height="auto" title="Portrait of Mc Denver Alba"></img>

            <header className="relative mt-5 text-center">
            
                <p className="text-lg text-east-bay-600">Hi, I'm</p>

                
                <h1 id="hero-name" className="hero-name mt-1 text-6xl font-bold text-gray-800">
                    MC DENVER
                </h1>
                
                <h2 id="hero-surname" className="hero-surname text-6xl text-transparent font-bold ">
                    ALBA
                </h2>

                <div className="divider my-8 w-16 h-1.5 rounded-md bg-linear-to-l from-blue-400 to-indigo-400 justify-self-center"></div>
                
                <div className="intro max-w-2xl space-y-1.5 text-center text-pretty text-east-bay-700">
                    <h3 className="tagline relative mb-8 text-3xl font-medium text-pretty sm:text-[2.1rem]">
                        <span className="relative text-violet-400">Full-Stack</span>
                        <span className="relative text-blue-400"> Web Developer</span>
                    </h3>
                    <p id="hero-desc" className="leading-6 text-pretty sm:text-lg sm:leading-8">I love designing web interfaces that are
                        <strong> modern </strong>
                        and
                        <strong> beautiful.</strong>

                        <br className="hidden sm:block" />
                            And I love building web apps using modern web technologies.
                    </p>
                    <div className="stack mt-6 flex flex-wrap justify-center gap-2 text-xs text-east-bay-600 sm:gap-3 sm:text-base">
                        <div className='border border-gray-300 shadow-xs px-3 py-1 rounded-md'>Tailwind CSS</div>
                        <div className='border border-gray-300 shadow-xs px-3 py-1 rounded-md'>Alpine JS</div>
                        <div className='border border-gray-300 shadow-xs px-3 py-1 rounded-md'>Laravel</div>
                        <div className='border border-gray-300 shadow-xs px-3 py-1 rounded-md'>Livewire</div>
                        <div className='border border-gray-300 shadow-xs px-3 py-1 rounded-md'>React</div>
                        <div className='border border-gray-300 shadow-xs px-3 py-1 rounded-md'>PHP</div>
                        <div className='border-2 border-dashed border-gray-300 shadow-xs px-3 py-1 rounded-md'>+ more</div>
                    </div>
                </div>
                
                <div className='absolute top-0 -left-3 md:-left-8 text-yellow-600 flex grow items-center' aria-hidden='true'>
                    <svg className="relative h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 17 16" fill="none">
                        <path d="M16.2395 8.00001L12.5869 7.10495C10.9853 6.71181 9.73604 5.45987 9.34373 3.85486L8.45057 0.194458L7.55742 3.85486C7.16702 5.45987 5.91583 6.71181 4.31424 7.10495L0.661621 8.00001L4.31424 8.89507C5.91583 9.2863 7.16511 10.5402 7.55742 12.1452L8.45057 15.8056L9.34373 12.1452C9.73413 10.5402 10.9853 9.28821 12.5869 8.89507L16.2395 8.00001Z" fill="currentColor"></path>
                    </svg>
                </div>
                <div className='absolute top-96 -left-3 md:-left-24 text-blue-400 flex grow items-center' aria-hidden='true'>
                    <svg className="relative h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 17 16" fill="none">
                        <path d="M16.2395 8.00001L12.5869 7.10495C10.9853 6.71181 9.73604 5.45987 9.34373 3.85486L8.45057 0.194458L7.55742 3.85486C7.16702 5.45987 5.91583 6.71181 4.31424 7.10495L0.661621 8.00001L4.31424 8.89507C5.91583 9.2863 7.16511 10.5402 7.55742 12.1452L8.45057 15.8056L9.34373 12.1452C9.73413 10.5402 10.9853 9.28821 12.5869 8.89507L16.2395 8.00001Z" fill="currentColor"></path>
                    </svg>
                </div>
                <div className='absolute top-16 -right-3 md:-right-11 text-yellow-600 flex grow items-center' aria-hidden='true'>
                    <svg className="relative h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 17 16" fill="none">
                        <path d="M16.2395 8.00001L12.5869 7.10495C10.9853 6.71181 9.73604 5.45987 9.34373 3.85486L8.45057 0.194458L7.55742 3.85486C7.16702 5.45987 5.91583 6.71181 4.31424 7.10495L0.661621 8.00001L4.31424 8.89507C5.91583 9.2863 7.16511 10.5402 7.55742 12.1452L8.45057 15.8056L9.34373 12.1452C9.73413 10.5402 10.9853 9.28821 12.5869 8.89507L16.2395 8.00001Z" fill="currentColor"></path>
                    </svg>
                </div>
                <div className='absolute top-120 -right-2 md:-right-35 text-violet-400 flex grow items-center' aria-hidden='true'>
                    <svg className="relative h-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 17 16" fill="none">
                        <path d="M16.2395 8.00001L12.5869 7.10495C10.9853 6.71181 9.73604 5.45987 9.34373 3.85486L8.45057 0.194458L7.55742 3.85486C7.16702 5.45987 5.91583 6.71181 4.31424 7.10495L0.661621 8.00001L4.31424 8.89507C5.91583 9.2863 7.16511 10.5402 7.55742 12.1452L8.45057 15.8056L9.34373 12.1452C9.73413 10.5402 10.9853 9.28821 12.5869 8.89507L16.2395 8.00001Z" fill="currentColor"></path>
                    </svg>
                </div>

                
                {/* <img src="https://zahirnia.com/build/assets/blue_butterfly-m4iGeEyp.webp" alt="" className="pointer-events-none absolute top-0 -left-8 h-9 will-change-transform" data-parallax="8" aria-hidden="true" style={{ transform: 'translate3d(7.99px, -7.51px, 0px)' }}></img>

                
                <img src="https://zahirnia.com/build/assets/teal_butterfly-DUoTl0qg.webp" alt="" className="pointer-events-none absolute top-20 -right-11 h-7 will-change-transform sm:top-25 sm:-right-20 sm:h-8" data-parallax="5" aria-hidden="true" style={{ transform: 'translate3d(5px, -4.69px, 0px)' }}></img> */}
            </header>
        </section>
    )
}