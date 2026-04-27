import { BrowserRouter, Route, Routes } from "react-router-dom"
import Navbar from "./componentes/navbar/Navbar"
import Home from "./componentes/page/home/Home"
import FormCategoria from "./componentes/categoria/formcategoria/FormCategoria"
import ListarCategorias from "./componentes/categoria/listacategoria/ListaCategoria"
import DeletarCategoria from "./componentes/categoria/deletarcategoria/DeletarCategorria"
import Footer from "./componentes/footer/Footer"



function App() {
    return (
        <BrowserRouter>
            <div className="flex flex-col min-h-screen">
                <Navbar />
                <main className="grow flex flex-col h-full">
                    <Routes>
                        <Route path='/' element={<Home />} />
                        <Route path='/home' element={<Home />} />

                        {/* Categorias */}
                        <Route path='/categorias' element={<ListarCategorias />} />
                        <Route path='/cadastrarcategoria' element={<FormCategoria />} />
                        <Route path='/editarcategoria/:id' element={<FormCategoria />} />
                        <Route path='/deletarcategoria/:id' element={<DeletarCategoria />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </BrowserRouter>
    )
}

export default App