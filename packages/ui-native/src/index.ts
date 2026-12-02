import { createElement, type ReactNode } from "react";
import { Pressable, Text, View } from "react-native";

export function Card({ children }: { children: ReactNode }) {
  return createElement(
    View,
    {
      className: "w-full rounded-3xl border border-slate-800 bg-slate-900 p-6",
    } as any,
    children,
  );
}

export function Button({
  children,
  onPress,
}: {
  children: ReactNode;
  onPress?: () => void;
}) {
  return createElement(
    Pressable,
    {
      onPress,
      className: "rounded-xl bg-violet-600 px-4 py-3 active:bg-violet-500",
    } as any,
    createElement(
      Text,
      { className: "text-center font-semibold text-white" } as any,
      children,
    ),
  );
}
