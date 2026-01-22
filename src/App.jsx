import { useEffect, useState } from "react"
import { Search } from "./Search"
import { CharacterGrid } from "./Grid"
import "./App.css"

export const App = ()=>{
  const [data, setData] = useState([])
  const [filteredData, setFilteredData] = useState([])
  const [keyword, setKeyword] = useState("")

  useEffect(() => {
    async function getData() {
      const res = await fetch("https://rickandmortyapi.com/api/character")
      const rawData = await res.json()
      const charData = rawData.results

      setData(charData)
      setFilteredData(charData)
    }

    getData()
  }, [])

  function handleSearch(event) {
    event.preventDefault()

    const result = data.filter((char) =>
      char.name.toLowerCase().includes(keyword.toLowerCase())
    )

    setFilteredData(result)
  }

  return (
    
      <div>
        <Search keyword={keyword} setKeyword={setKeyword} onSubmit={handleSearch} />
        <CharacterGrid data={filteredData} />
      </div>
    
  )
}