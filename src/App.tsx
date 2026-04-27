import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './componentes/navbar/Navbar'
import Footer from './componentes/footer/Footer'
import Home from './componentes/page/home/Home'



function App() {
    return (
        <BrowserRouter>
            <div className="flex flex-col min-h-screen">
                <Navbar />
                <main className="grow flex flex-col h-full">
                    <Routes>
                        <Route path='/' element={<Home />} />
                        <Route path='/home' element={<Home />} />

                    </Routes>
                </main>
                <Footer />
            </div>
        </BrowserRouter>
    )
}

export default App