function Search({ value, onChange }) {
  return (
    <div className="search-container">
      <input
        type="search"
        placeholder="Pesquisar teclado..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}

export default Search;