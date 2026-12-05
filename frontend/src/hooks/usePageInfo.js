import { useEffect, useState } from "react";
import api, { getErrorMessage } from "../lib/api.js";

export default function usePageInfo(slug) {
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    api.get(`/pages/${slug}`)
      .then(({ data }) => {
        if (active) setPage(data);
      })
      .catch((requestError) => {
        if (active) setError(getErrorMessage(requestError));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  return { page, loading, error };
}
