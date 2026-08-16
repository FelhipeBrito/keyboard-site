import { useMemo, useState } from "react";

import Search from "../components/Search";
import Filters from "../components/Filters";
import ProductGrid from "../components/ProductGrid";

import { keyboards } from "../data/Keyboards";

function Home() {
  const [search, setSearch] = useState("");

  const [filters, setFilters] = useState({
    category: "all",
    switch: "all",
    connection: "all",
    layout: "all"
  });

  const categories = useMemo(() => {
    return [
      ...new Set(
        keyboards
          .map((keyboard) => keyboard.category)
          .filter(Boolean)
      )
    ];
  }, []);

  const switches = useMemo(() => {
    return [
      ...new Set(
        keyboards
          .map((keyboard) => keyboard.switch)
          .filter(Boolean)
      )
    ];
  }, []);

  const connections = useMemo(() => {
    return [
      ...new Set(
        keyboards
          .map((keyboard) => keyboard.connection)
          .filter(Boolean)
      )
    ];
  }, []);

  const layouts = useMemo(() => {
    return [
      ...new Set(
        keyboards
          .map((keyboard) => keyboard.layout)
          .filter(Boolean)
      )
    ];
  }, []);

  function handleFilterChange(filter, value) {
    setFilters((current) => ({
      ...current,
      [filter]: value
    }));
  }

  const filteredKeyboards = useMemo(() => {
    const normalizedSearch = search
      .trim()
      .toLowerCase();

    return keyboards.filter((keyboard) => {
      const matchesSearch =
        normalizedSearch === "" ||
        keyboard.name
          .toLowerCase()
          .includes(normalizedSearch) ||
        keyboard.category
          ?.toLowerCase()
          .includes(normalizedSearch) ||
        keyboard.switch
          ?.toLowerCase()
          .includes(normalizedSearch) ||
        keyboard.connection
          ?.toLowerCase()
          .includes(normalizedSearch) ||
        keyboard.layout
          ?.toLowerCase()
          .includes(normalizedSearch);

      const matchesCategory =
        filters.category === "all" ||
        keyboard.category === filters.category;

      const matchesSwitch =
        filters.switch === "all" ||
        keyboard.switch === filters.switch;

      const matchesConnection =
        filters.connection === "all" ||
        keyboard.connection === filters.connection;

      const matchesLayout =
        filters.layout === "all" ||
        keyboard.layout === filters.layout;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesSwitch &&
        matchesConnection &&
        matchesLayout
      );
    });
  }, [search, filters]);

  return (
    <main>
      <section className="hero">
        <h1>
          Encontre seu próximo teclado
        </h1>

        <p>
          Encontre teclados e confira as ofertas
          disponíveis no Mercado Livre.
        </p>

        <Search
          value={search}
          onChange={setSearch}
        />
      </section>

      <section className="products-section">
        <div className="container">
          <h2>Teclados</h2>

          <Filters
            filters={filters}
            onFilterChange={handleFilterChange}
            categories={categories}
            switches={switches}
            connections={connections}
            layouts={layouts}
          />

          <p className="results-count">
            {filteredKeyboards.length}{" "}
            {filteredKeyboards.length === 1
              ? "teclado encontrado"
              : "teclados encontrados"}
          </p>

          <ProductGrid
            products={filteredKeyboards}
          />
        </div>
      </section>
    </main>
  );
}

export default Home;