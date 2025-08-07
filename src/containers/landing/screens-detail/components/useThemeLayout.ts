import React, { useState } from "react";

interface ThemeLayoutProps {
  parsedTheme: any;
  parsedLayout: any;
}

const useThemeLayout = ({ parsedTheme, parsedLayout }: ThemeLayoutProps) => {
  const [themeValue, setThemeValue] = useState("");
  const [layoutValue, setLayoutValue] = useState("");
  const parseThemeAndLayout = {
    theme: { ...parsedTheme },
    layout: { ...parsedLayout },
  };

  const extractJsonFromApiResult = (apiResult: any) => {
    // Remove markdown code block
    let data = apiResult;
    data = data.replace(/```json\n?/, "").replace(/```/, "");

    // Parse the stringified JSON
    try {
      return JSON.parse(data);
    } catch (e) {
      console.error("Failed to parse JSON:", e);
      return null;
    }
  };

  const handleUpdate = async (type: "theme" | "layout") => {
    console.log("type: ", type);
    try {
      if (type === "theme") {
        try {
          const response = await fetch("/api/modify-theme-layout", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              detail: JSON.stringify(parsedTheme),
              prompt: themeValue,
            }),
          });
          console.log("response: ", response);
          if (response.ok) {
            const result = await response.json();
            console.log("result: ", result);
            const themeObject = extractJsonFromApiResult(result?.data);
            console.log("themeObject: ", themeObject);
          }
        } catch (error) {
          console.log("error", error);
        }
      } else {
        const parsed = JSON.parse(layoutValue);
        setLayoutValue(JSON.stringify(parsed, null, 2));
      }
    } catch {
      alert("Invalid JSON format!");
    }
  };

  return {
    themeValue,
    setThemeValue,
    layoutValue,
    setLayoutValue,
    parseThemeAndLayout,
    handleUpdate,
  };
};

export default useThemeLayout;
