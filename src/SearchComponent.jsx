import { useState } from "react";
import { useDebounce } from "./useDebounce";
import { useSearch } from "./useSearch";
import NotificationCard from "./NotificationCard";

export default function SearchComponent({ data }) {
  const [input, setInput] = useState("");
  const debouncedQuery = useDebounce(input, 500);
  const { results, loading } = useSearch(debouncedQuery, data);
  return (
    <div style={{ padding: "20px", maxWidth: "400px" }}>
      <input
        type="text"
        placeholder="Search notifications..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      {loading && <p>Loading...</p>}

      {!loading && debouncedQuery && results.length === 0 && (
        <p>No results found</p>
      )}

      {results.map((n, index) => (
        <NotificationCard key={index} notification={n} />
      ))}
    </div>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          
  );
}