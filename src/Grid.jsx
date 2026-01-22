export function CharacterGrid(props) {
  return (
    <div className="flex items-center mx-8">
        <div className="grid grid-cols-4 gap-4">
            {props.data.map((char) => (
                <div key={char.id} className="flex flex-col justify-center items-center">
                    <img src={char.image} alt={char.name} />
                    <p>{char.name}</p>
                </div>
            ))}
        </div>
    </div>
  )
}