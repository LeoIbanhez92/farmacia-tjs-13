import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { buscar, deletar } from '../../../service/Service'
import type Categoria from '../../models/Categoria'

function DeletarCategoria() {
    const navigate = useNavigate()
    const { id } = useParams<{ id: string }>()
    const [categoria, setCategoria] = useState<Categoria>({ id: 0, nome: '', produto: [] })

    async function buscarCategoriaById(id: string) {
        await buscar(`/categorias/${id}`, setCategoria)
    }

    useEffect(() => {
        if (id) buscarCategoriaById(id)
    }, [id])

    async function deletarCategoria() {
        try {
            await deletar(`/categorias/${id}`)
            alert('Categoria deletada com sucesso!')
            navigate('/categorias')
        } catch (error) {
            alert('Erro ao deletar categoria!')
        }
    }

    return (
        <div className='flex justify-center w-full my-8'>
            <div className='flex flex-col items-center gap-6 w-full max-w-md'>
                
                <h1 className='text-3xl font-bold text-indigo-900'>
                    Deletar categoria
                </h1>
                <p className='text-lg text-center'>
                    Você tem certeza de que deseja apagar a categoria ?
                </p>

                <div className='flex flex-col w-full rounded-lg overflow-hidden border border-indigo-500'>
                    <div className='bg-indigo-800 text-white font-bold text-xl py-3 px-6'>
                        Categoria
                    </div>
                    <div className='bg-white text-xl py-4 px-6'>
                        {categoria.nome}
                    </div>
                </div>

                <div className='flex w-full gap-0 rounded-lg overflow-hidden'>
                    <button
                        onClick={() => navigate('/categorias')}
                        className='w-full bg-red-500 hover:bg-red-700 text-white text-2xl py-3 flex items-center justify-center transition-colors'>
                        ✕
                    </button>
                    <button
                        onClick={deletarCategoria}
                        className='w-full bg-indigo-500 hover:bg-indigo-800 text-white text-2xl py-3 flex items-center justify-center transition-colors'>
                        ✓
                    </button>
                </div>

            </div>
        </div>
    )
}

export default DeletarCategoria