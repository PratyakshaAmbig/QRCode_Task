import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function ScanEvent() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/events/scan/${id}`)
      .then(res => setData(res.data));
  }, [id]);

  if (!data) return <p className="text-center mt-10">Scanning...</p>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow text-center">
        <h2 className="text-xl font-bold">{data.message}</h2>

        {data.success && (
          <p className="mt-2 text-green-600">
            Remaining Members: {data.remaining}
          </p>
        )}
      </div>
    </div>
  );
}
