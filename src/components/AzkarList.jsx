import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";

const AzkarList = ({ type }) => {
  const [azkar, setAzkar] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("https://raw.githubusercontent.com/nawafalqari/azkar-api/56df51279ab6eb86dc2f6202c7de26c8948331c1/azkar.json")
      .then(res => setAzkar(res.data[type].filter(item => item?.content)))
      .catch(() => setError("فشل تحميل البيانات"));
  }, [type]);

  if (error) return <p className="text-danger">{error}</p>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 0.5 }}
      className="container mt-4"
    >
      <h2 className="azkar-title">{type}</h2>
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {azkar.map((zekr, i) => (
          <div className="col" key={i}>
            <div className="azkar-card p-3 h-100">
              <p>{zekr.content}</p>
              {zekr.count && <p className="azkar-count">عدد التكرار: {zekr.count}</p>}
              {zekr.reference && <p className="azkar-reference">{zekr.reference}</p>}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default AzkarList;
