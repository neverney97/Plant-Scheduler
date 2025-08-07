import React from 'react'
import PlantForm from './components/PlantForm'

const App = () => {
  return (
    <div className="min-h-screen bg-green-50 flex flex-col items-center py-10 px-4 font-sans text-gray-800">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-green-800 tracking-tight">
          Plant Care Dashboard
        </h1>
        <p className="mt-3 text-lg text-green-600">
          Keep track of your plant's daily needs.
        </p>
        <p className="mt-2 text-md text-green-600">
          Watering, sunlight, and more!
        </p>
      </header>
      <PlantForm />
    </div>
  )
}

export default App