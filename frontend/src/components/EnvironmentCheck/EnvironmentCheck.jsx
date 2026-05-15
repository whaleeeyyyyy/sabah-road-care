import React, { useEffect, useState } from "react";
import { validateConfig } from "../../config/environment";

const EnvironmentCheck = ({ children }) => {
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkConfig = () => {
      validateConfig();
      setIsChecking(false);
    };

    checkConfig();
  }, []);

  if (isChecking) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        <div>Loading configuration...</div>
      </div>
    );
  }

  return (
    <>
      {children}
    </>
  );
};

export default EnvironmentCheck;
