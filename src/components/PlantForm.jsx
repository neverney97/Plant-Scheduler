import React from 'react'
import { useState } from 'react'

export default function PlantForm(props) {
  // State to manage the plant name and care tasks
  const [plantName, setPlantName] = useState('')
  const [careTasks, setCareTasks] = useState('')

  // Handle changes to the plant name input
  const handlePlantNameChange = (e) => {
    setPlantName(e.target.value)
  }
  // Handle changes to the care tasks input
  const handleCareTasksChange = (e) => {
    setCareTasks(e.target.value)
  }

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault()
    const newPlant = {
      name: plantName,
      tasks: careTasks.split(',').map(task => task.trim())
    }
    props.onAddPlant(newPlant)
    setPlantName('')
    setCareTasks('')
  }


  return (
    <div className="container mx-auto px-4 w-full">
        <section className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border-2 border-green-200 md:col-span-1 w-full max-w-md mx-auto">
          <h1 className="text-2xl md:text-3xl font-semibold text-green-700 mb-6">
            Add a New Plant
          </h1>
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-2xl space-y-6 transition-all duration-300">
            <label className="block mb-4">
              Plant Name
            </label>
            <input value={plantName} onChange={handlePlantNameChange} name='name' type='text' placeholder='Enter Plant Name...' required className="mt-1 mb-4 block w-full px-4 py-2 border border-green-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 transform transition duration-300 ease-in-out hover:scale-105" />
            <label className="block mb-4">
              Care Tasks
            </label>
            <input value={careTasks} onChange={handleCareTasksChange} name='tasks' type='text' placeholder='Enter Your Task here...' required className="mt-1 mb-4 block w-full px-4 py-2 border border-green-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 transform transition duration-300 ease-in-out hover:scale-105" />
            <button
          type="submit"
          className="p-2 text-white bg-green-600 rounded-full transform transition duration-300 ease-in-out hover:scale-105 shadow-md">
              Add Plant
            </button>

          </form>
        </section>
    </div>
  )
}