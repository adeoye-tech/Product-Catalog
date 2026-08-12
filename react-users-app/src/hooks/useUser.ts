import { useEffect, useState } from "react";
import type { User } from "../types/User";

function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await fetch(
          
  "https://jsonplaceholder.typicode.com/users"

        );

        if (!response.ok) {
          throw new Error("Failed to fetch users.");
        }

        const data: User[] = await response.json();
        setUsers(data);
      }

      catch (err) {
  console.error(err);

  if (err instanceof Error) {
    setError(err.message);
  } else {
    setError("Unknown error");
  }
}

      finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  return { users, loading, error };
}

export default useUsers;