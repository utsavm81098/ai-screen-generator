import { Button, Card, Grid, Stack, Text, Textarea } from "@mantine/core";
import React, { memo, useState } from "react";
import useThemeLayout from "./useThemeLayout";

interface ThemeLayoutInfoProps {
  prompt?: string;
  defaultLayout?: string;
  defaultTheme?: string;
  parsedTheme: any;
  parsedLayout: any;
}
const ThemeLayoutInfo: React.FC<ThemeLayoutInfoProps> = ({
  prompt,
  parsedTheme,
  parsedLayout,
}) => {
  // const [themeValue, setThemeValue] = useState("");
  // const [layoutValue, setLayoutValue] = useState("");
  // const parseThemeAndLayout = {
  //   theme: { ...parsedTheme },
  //   layout: { ...parsedLayout },
  // };

  const {
    themeValue,
    setThemeValue,
    layoutValue,
    setLayoutValue,
    parseThemeAndLayout,
    handleUpdate,
  } = useThemeLayout({ parsedTheme, parsedLayout });

  return (
    <Stack gap="lg">
      {prompt && (
        <Card radius="lg" padding="lg" withBorder>
          <Text
            fw={700}
            style={{
              letterSpacing: "0.5px",
              fontFamily: "Inter, sans-serif",
            }}
            mb={8}
          >
            {prompt}
          </Text>
        </Card>
      )}
      <Grid align="stretch">
        {parseThemeAndLayout
          ? Object.entries(parseThemeAndLayout).map(([key, value]) => (
              <Grid.Col key={key} span={{ base: 12, sm: 6 }} h="100%">
                <Card shadow="sm" padding="lg" radius="md" withBorder>
                  <Text fw={600} size="md" mb="xs">
                    {key === "theme" ? "🎨 Default Theme" : "🗂️ Default Layout"}
                  </Text>
                  <Stack gap={4}>
                    <Text size="sm" c="dimmed">
                      {value.description}
                    </Text>
                    <pre
                      style={{
                        background: "#f6f8fa",
                        padding: "12px",
                        borderRadius: "8px",
                        fontSize: "13px",
                        overflowY: "auto",
                        whiteSpace: "pre-wrap",
                        maxHeight: "300px",
                      }}
                    >
                      {JSON.stringify(value, null, 2)}
                    </pre>
                  </Stack>
                  <Stack gap="md" mt="sm">
                    <Textarea
                      label={`Edit ${
                        key === "theme" ? "Theme" : "Layout"
                      } JSON`}
                      maxRows={8}
                      minRows={8}
                      value={key === "theme" ? themeValue : layoutValue}
                      onChange={(e) =>
                        key === "theme"
                          ? setThemeValue(e.currentTarget.value)
                          : setLayoutValue(e.currentTarget.value)
                      }
                      autosize
                    />
                    <Stack align="flex-start">
                      <Button
                        onClick={() => handleUpdate(key as "theme" | "layout")}
                      >
                        Submit
                      </Button>
                    </Stack>
                  </Stack>
                </Card>
              </Grid.Col>
            ))
          : null}
      </Grid>
    </Stack>
  );
};

export default memo(ThemeLayoutInfo);
