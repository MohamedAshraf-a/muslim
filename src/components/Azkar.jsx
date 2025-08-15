import React, { useState } from "react";
import AzkarList from "./AzkarList";
import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";

const Azkar = () => {
  const [selectedType, setSelectedType] = useState("");

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
      className="container mt-4"
    >
      <div className="d-flex gap-3 mb-3">
        <button
          className="btn btn-primary"
          onClick={() => setSelectedType("أذكار الصباح")}
        >
          عرض أذكار الصباح
        </button>

        <button
          className="btn btn-success"
          onClick={() => setSelectedType("أذكار المساء")}
        >
          عرض أذكار المساء
        </button>

        <button
          className="btn btn-outline-danger"
          onClick={() => setSelectedType("")}
        >
          إغلاق
        </button>
      </div>

      {selectedType && <AzkarList type={selectedType} />}
    </motion.div>
  );
};

export default Azkar;
