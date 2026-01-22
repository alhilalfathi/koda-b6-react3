export function Search(props) {
  return (
    <form onSubmit={props.onSubmit} className="flex justify-center items-center h-24">
      <div className="border px-4 py-2 flex gap-3">
        <input type="text" placeholder="Input character name..." value={props.keyword} onChange={(e) => props.setKeyword(e.target.value)} className="outline-none"/>
        <button type="submit" className="bg-stone-700 text-white px-4">
          Search
        </button>
      </div>
    </form>
  )
}