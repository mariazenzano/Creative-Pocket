import { Text, type TextProps } from "react-native";

type Props = TextProps & { level?: 1 | 2 | 3 | 4 };

export default function Heading({ level = 2, ...props }: Props) {
  const webProps: Record<string, unknown> = { "aria-level": level };
  return <Text accessibilityRole="header" {...webProps} {...props} />;
}