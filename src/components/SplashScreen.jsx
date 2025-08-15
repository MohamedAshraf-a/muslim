import React from "react";
import { motion } from "framer-motion";

export default function SplashScreen() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backdropFilter: "blur(6px)", // طمس الخلفية
        backgroundColor: "rgba(0, 0, 0, 0.4)", // طبقة شفافة
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999
      }}
    >
      <motion.h1
        initial={{ y: 0, opacity: 1, scale: 1 }}
        animate={{ y: -100, opacity: 0, scale: 0.9 }}
        transition={{ duration: 2, ease: "easeInOut" }}
        style={{
          color: "white",
          fontSize: "2.8rem",
          fontWeight: "bold",
          textShadow: "0 2px 8px rgba(0,0,0,0.6)",
          fontFamily: "'Amiri', serif" // شكل خط عربي جميل
        }}
      >
        ﷺ صلِّ على النبي
      </motion.h1>
    </motion.div>
  );
}
