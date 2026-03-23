import { Container } from "../../components/container";


//Imagens
import Img3 from "../../assets/Rs6/3.jpg"
import BMW from "../../assets/Bmw/1.jpg"
import Porsche from "../../assets/Porsche/1.jpg"



// interface CarImageProps {
//   name: string,
//   url: string,
//   uid: string,
// }

export function Home () {
  

  return (
    <Container>
      <section className="bg-white p-4 rounded-lg w-full max-w-3xl mx-auto flex justify-center items-center gap-2">

        <input 
          className="w-full border-2 rounded-lg h-9 px-3 outline-none"
          placeholder="Digite o nome do Carro"
        />
        <button className="bg-red-500 h-9 px-8 rounded-lg text-white font-medium text-lg">
          Buscar
        </button>

      </section>

      <h1 className="font-bold text-center mt-6 text-2xl mb-4">
        Carros Novos e Usados em Todo Brasil
      </h1>

      <main className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

        {/* Audi */}
        <section className="w-full bg-white rounded-lg">
          <img 
            className="w-full rounded-lg mb-2 max-h-72 hover:scale-105 transition-all duration-500"
            src={Img3} 
            alt="" 
          />
          <p className="font-bold mt-1 mb-2 px-2">Audi RS6</p>

          <div className="flex flex-col px-2">
            <span className="text-zinc-700 mb-6">Ano 2020 | 32.000 Km</span>
            <strong className="text-black font-medium text-xl">R$ 2.000.000,00</strong>
          </div>

          <div className="w-full h-px bg-slate-200 my-2"></div>

          <div className="px-2 pb-2">
            <span className="text-zinc-700">
              Campo Grande - Ms
            </span>
          </div>
        </section>

        {/* BMW */}
        <section className="w-full bg-white rounded-lg">
          <img 
            className="w-full rounded-lg mb-2 max-h-72 hover:scale-105 transition-all duration-500"
            src={BMW} 
            alt="" 
          />
          <p className="font-bold mt-1 mb-2 px-2">BMW M3</p>

          <div className="flex flex-col px-2">
            <span className="text-zinc-700 mb-6">Ano 2020 | 32.000 Km</span>
            <strong className="text-black font-medium text-xl">R$ 2.000.000,00</strong>
          </div>

          <div className="w-full h-px bg-slate-200 my-2"></div>

          <div className="px-2 pb-2">
            <span className="text-zinc-700">
              Campo Grande - Ms
            </span>
          </div>
        </section>

        {/* Porsche */}
        <section className="w-full bg-white rounded-lg">
          <img 
            className="w-full rounded-lg mb-2 max-h-72 hover:scale-105 transition-all duration-500"
            src={Porsche} 
            alt="" 
          />
          <p className="font-bold mt-1 mb-2 px-2">Porsche GT3 Rs</p>

          <div className="flex flex-col px-2">
            <span className="text-zinc-700 mb-6">Ano 2020 | 32.000 Km</span>
            <strong className="text-black font-medium text-xl">R$ 2.000.000,00</strong>
          </div>

          <div className="w-full h-px bg-slate-200 my-2"></div>

          <div className="px-2 pb-2">
            <span className="text-zinc-700">
              Campo Grande - Ms
            </span>
          </div>
        </section>

      </main>
    </Container>
  )
}

