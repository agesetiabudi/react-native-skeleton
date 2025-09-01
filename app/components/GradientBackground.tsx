import React from "react";
import { ViewStyle } from "react-native";
import LinearGradient from "react-native-linear-gradient";

type Props = {
  children?: React.ReactNode;
  style?: ViewStyle;
  colors?: string[];
  locations?: number[];
  start?: { x: number; y: number };
  end?: { x: number; y: number };
};

export default function GradientBackground({
  children,
  style,
  colors = ["#232323", "#6A6A6A"],
  locations = [0, 0.81],
  start = { x: 0.5, y: 0 },
  end = { x: 0.5, y: 1 },
}: Props) {
  return (
    <LinearGradient
      colors={colors}
      locations={locations}
      start={start}
      end={end}
      style={[{ flex: 1 }, style]}
    >
      {children}
    </LinearGradient>
  );
}
