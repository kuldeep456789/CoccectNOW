import { useEffect, useState } from "react";
import api from "../services/api";

/** Simple client-side cache for user profiles. */
const cache: Record<string, any> = {};

/**
 * Batch-fetch user profiles by UID with client-side caching.
 * Only fetches UIDs not already in the cache.
 */
export const useUsersInfo = (userIds: string[]) => {
  const [data, setData] = useState<any[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      const toFetch = (userIds || []).filter((id) => !cache[id]);

      // All already cached
      if (toFetch.length === 0) {
        setData(
          userIds.map((id) => ({
            data: () => cache[id],
            id: cache[id]?.uid,
          }))
        );
        setLoading(false);
        return;
      }

      try {
        const response = await api.post("/users/batch", { uids: toFetch });
        const fetchedUsers = response.data;

        fetchedUsers.forEach((user: any) => {
          cache[user.uid] = user;
        });

        const fullList = userIds.map((id) => {
          const user = cache[id];
          return { data: () => user, id: user?.uid };
        });

        setData(fullList);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError(true);
        setLoading(false);
      }
    };

    if (userIds?.length > 0) {
      fetchUsers();
    } else {
      setLoading(false);
    }
  }, [JSON.stringify(userIds)]);

  return { data, loading, error };
};
