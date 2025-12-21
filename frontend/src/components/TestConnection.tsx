import { useEffect, useState } from "react";

import api from "../services/api";

interface ResponseData {
  value: string;
  date: string;
}

function TestConnection() {
  const [message, setMessage] = useState<ResponseData>({
    value: "",
    date: "",
  });

  useEffect(() => {
    api
      .get("/")
      .then((response) => {
        setMessage({
          value: response.data.message,
          date: response.data.timestamp,
        });
      })
      .catch(() => {
        setMessage({
          value: "connection failed",
          date: "",
        });
      });
  }, []);

  return (
    <div className="p-4 bg-gray-100 rounded-lg">
      <h2 className="text-lg font-bold mb-2">Backend Connection Test</h2>

      <p>
        Backend says: <span className="font-semibold">{message.value}</span>
      </p>
      <p>
        Date: <span className="font-semibold">{message.date}</span>
      </p>
    </div>
  );
}

export default TestConnection;
