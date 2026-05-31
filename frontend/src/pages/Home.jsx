function Home() {
  return (
    <main className="flex flex-col items-center justify-center mt-32 px-6">
      <h1 className="text-6xl font-bold mb-6 text-center">
        Bienvenido a ProviMatch
      </h1>

      <p className="text-zinc-400 text-xl text-center max-w-2xl">
        Plataforma innovadora para conectar empresas con talentos
        locales de Providencia mediante procesos inclusivos,
        transparentes y eficientes.
      </p>

      <div className="flex gap-4 mt-10">
        <button className="bg-blue-500 px-6 py-3 rounded-lg hover:bg-blue-600">
          Comenzar
        </button>

        <button className="bg-zinc-700 px-6 py-3 rounded-lg hover:bg-zinc-600">
          Saber más
        </button>
      </div>
    </main>
  )
}

export default Home