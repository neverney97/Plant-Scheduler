import React from 'react'

const PlantForm = () => {
  return (
    <div className="container mx-auto px-4 w-full">
        <section className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border-2 border-green-200 md:col-span-1 w-full max-w-md mx-auto">
          <h1 className="text-2xl md:text-3xl font-semibold text-green-700 mb-6">
            Add a New Plant
          </h1>
          <form>
            <label className="block mb-4">
              Plant Name
            </label>
            <input className="mt-1 block w-full px-4 py-2 border border-green-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 transition duration-150 ease-in-out" />
            <label className="block mb-4">
              Care Tasks
            </label>
            <input className="mt-1 block w-full px-4 py-2 border border-green-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 transition duration-150 ease-in-out" />

          </form>
        </section>
    </div>
  )
}

export default PlantForm