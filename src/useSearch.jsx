
import { useEffect, useRef, useState } from "react";
import { Mock } from "./Mock";
 
export function useSearch(query, data) {
  const [results, setResults] = useState(data||[]);
  const [loading, setLoading] = useState(false);

  const requestId = useRef(0);

  useEffect(() => {
    if (!query) {
      setResults(data);
      setLoading(false);
      requestId.current += 1;
      return;
    }

    const currentRequest = ++requestId.current;
    setLoading(true);
    Mock(query, data).then((res) => {
      if (currentRequest === requestId.current) {
        setResults(res);
        setLoading(false);
      }
    });
  }, [query, data]);
    
  return { results, loading };
}
