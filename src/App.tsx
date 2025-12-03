import { useState } from "react";
import { SORT_ORDERS, type SortOrder } from "./shared/interfaces/sorting";
import { SortDropdown } from "./components/SortDropdown";
import { ProductList } from "./components/ProductList";

function App() {
  const [sort, setSort] = useState<SortOrder>(SORT_ORDERS.Recommended);

  return (
    <main className="min-h-screen p-8 flex flex-col items-center bg-gray-100">
      <div className="w-full max-w-[1200px] gap-6 flex flex-col">
        <SortDropdown value={sort} onChange={setSort} />

        <ProductList sort={sort} />
      </div>
    </main>
  );
}

export default App;
