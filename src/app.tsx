const App = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-700/70">
      <div className="rounded-lg bg-white p-8 shadow-md">
        <h1 className="mb-4 text-3xl font-bold text-blue-600">
          Hello Tailwind!
        </h1>
        <p className="text-gray-700">
          Tailwind CSS успешно настроен с Vite + React
        </p>
        <button className="mt-4 rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-700">
          Click me
        </button>
      </div>
    </div>
  )
}

export default App
