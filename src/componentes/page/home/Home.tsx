import { Link } from "react-router-dom"

function Home() {
    return (
        <>
            <div className="bg-purple-700 flex justify-center grow flex-1 h-full min-h-full">
                <div className='container grid grid-cols-1 md:grid-cols-2 text-white'>

                    <div className="flex justify-center pb-4 md:pb-0 order-first md:order-last">
                        <img
                            src="/homefarmacia.png"
                            alt="Imagem Página Home"
                            className='w-1/2 md:w-2/3'
                        />
                    </div>

                    <div className="flex flex-col gap-4 items-center justify-center py-4 text-center order-last md:order-first w-full">
                        <h2 className='text-3xl md:text-5xl font-bold text-center w-full'>
                            Bem Vindo à FarmeRindo
                        </h2>
                        <p className='text-base md:text-xl text-center w-full'>
                            Saúde em dia e sem drama: aqui você encontra remédios e produtos farmacêuticos pra ficar zerado!
                        </p>

                        <div className="flex justify-around gap-4">
                            <Link to='/categorias'
                                className='rounded text-white border-white border-solid border-2 py-2 px-4 hover:bg-white hover:text-purple-700 transition-colors'>
                                Ver Categorias
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Home