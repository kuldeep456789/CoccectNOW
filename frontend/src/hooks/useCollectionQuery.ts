import { useEffect, useState } from "react";
import api from "../services/api";

/**
 * Generic hook for fetching a list (collection) from an API endpoint.
 * Provides loading, error, data states and a refetch function.
 */
export const useCollectionQuery = (key: string, url: string) => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchData = async () => {
    try {
      const response = await api.get(url);
      setData(response.data);
      setError(false);
    } catch (err) {
      console.error(err);
      setError(true);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [key, url]);

  return { loading, error, data, refetch: fetchData };
};
