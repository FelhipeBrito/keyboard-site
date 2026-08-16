import { useState } from "react";

function Filters({
  filters,
  onFilterChange,
  categories,
  switches,
  connections,
  layouts,
  category,
  setCategory,
  switchType,
  setSwitchType,
  layout,
  setLayout,
  connection,
  setConnection,
}) {
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div>
      <div className="filters-header">
        <strong>Filtros</strong>

        <button
          type="button"
          className="filters-toggle"
          onClick={() => setShowFilters((value) => !value)}
        >
          {showFilters ? "Ocultar filtros" : "Mostrar filtros"}
        </button>
      </div>

      {showFilters && (
        <div className="filters">
          <div className="filters">
            <div className="filter-group">
              <label htmlFor="category">Categoria</label>

              <select
                id="category"
                value={filters.category}
                onChange={(event) =>
                  onFilterChange("category", event.target.value)
                }
              >
                <option value="all">Todas</option>

                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="switch">Switch</label>

              <select
                id="switch"
                value={filters.switch}
                onChange={(event) =>
                  onFilterChange("switch", event.target.value)
                }
              >
                <option value="all">Todos</option>

                {switches.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="connection">Conexão</label>

              <select
                id="connection"
                value={filters.connection}
                onChange={(event) =>
                  onFilterChange("connection", event.target.value)
                }
              >
                <option value="all">Todas</option>

                {connections.map((connection) => (
                  <option key={connection} value={connection}>
                    {connection}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="layout">Layout</label>

              <select
                id="layout"
                value={filters.layout}
                onChange={(event) =>
                  onFilterChange("layout", event.target.value)
                }
              >
                <option value="all">Todos</option>

                {layouts.map((layout) => (
                  <option key={layout} value={layout}>
                    {layout}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Filters;
