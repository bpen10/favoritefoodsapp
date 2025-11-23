'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient'

type Person = {
  id?: number
  name: string
  favorite_food: string
}

export default function Home() {
  const [people, setPeople] = useState<Person[]>([])
  const [name, setName] = useState('')
  const [food, setFood] = useState('')

  useEffect(() => {
    fetchPeople()
  }, [])

  async function fetchPeople() {
    const { data, error } = await supabase.from('favoriteFoods').select('*')
    if (!error) setPeople(data || [])
  }

  async function addPerson() {
    if (!name || !food) return
    await supabase.from('favoriteFoods').insert([{ name, favorite_food: food }])

    setName('')
    setFood('')
    fetchPeople()
  }

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Favorite Foods 🍕</h1>

      <div className="flex gap-2 mb-4">
        <input
          className="border p-2 rounded"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="border p-2 rounded"
          placeholder="Favorite food"
          value={food}
          onChange={(e) => setFood(e.target.value)}
        />

        <button
          onClick={addPerson}
          className="bg-blue-600 text-white px-4 rounded"
        >
          Add
        </button>
      </div>

      <ul className="list-disc ml-6">
        {people.map((p) => (
          <li key={p.id}>
            {p.name} — {p.favorite_food}
          </li>
        ))}
      </ul>
    </main>
  )
}
