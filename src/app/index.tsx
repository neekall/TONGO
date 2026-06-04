import { Image } from "expo-image";
import { ScrollView, Text, View } from "react-native";

import { images } from "@/constants/images";

export default function Index() {
  return (
    <ScrollView
      className="tongo-screen"
      contentContainerStyle={{ padding: 16, gap: 14 }}
    >
      <View className="tongo-section gap-6">
        <Text className="tongo-title__eyebrow">Brand</Text>
        <View className="items-center gap-4">
          <Image
            source={images.mascotWelcome}
            className="h-36 w-48"
            contentFit="contain"
          />
          <View className="items-center gap-2">
            <Text className="font-poppins-bold text-[64px] leading-[76px] text-tongo-purple">
              Tongo
            </Text>
            <Text className="max-w-72 text-center tongo-text__body">
              Making language learning fun, personal, and out of this world.
            </Text>
          </View>
        </View>
      </View>

      <View className="tongo-section gap-4">
        <Text className="tongo-title__eyebrow">Colors</Text>
        <View className="flex-row flex-wrap gap-3">
          <ColorSwatch label="Tongo Blue" value="#00C6FF" className="bg-tongo-blue" />
          <ColorSwatch label="Tongo Purple" value="#7C3AED" className="bg-tongo-purple" />
          <ColorSwatch label="Deep Blue" value="#1A237E" className="bg-tongo-deep-blue" />
          <ColorSwatch label="Tongo Pink" value="#FF4DBD" className="bg-tongo-pink" />
          <ColorSwatch label="Tongo Indigo" value="#5B5CF6" className="bg-tongo-indigo" />
        </View>
      </View>

      <View className="tongo-section gap-4">
        <Text className="tongo-title__eyebrow">Typography</Text>
        <Text className="tongo-text__h1">Poppins</Text>
        <Text className="tongo-text__body">
          Poppins is a modern, geometric sans-serif typeface with a friendly
          personality.
        </Text>
        <View className="gap-2">
          <Text className="tongo-text__h2">H2 Section Title</Text>
          <Text className="tongo-text__h3">H3 Card / Module Title</Text>
          <Text className="tongo-text__h4">H4 Subheading</Text>
          <Text className="tongo-text__body-lg">Body Large important content</Text>
          <Text className="tongo-text__body">Body Medium body text</Text>
          <Text className="tongo-text__small">Body Small supporting text</Text>
          <Text className="tongo-text__caption">Caption labels, meta text</Text>
        </View>
      </View>

      <View className="tongo-section gap-4">
        <Text className="tongo-title__eyebrow">Buttons</Text>
        <View className="flex-row flex-wrap gap-3">
          <View className="tongo-button__primary">
            <Text className="font-poppins-semibold text-sm text-white">Continue</Text>
          </View>
          <View className="tongo-button__secondary">
            <Text className="font-poppins-semibold text-sm text-tongo-purple">
              Learn More
            </Text>
          </View>
          <View className="tongo-button__ghost">
            <Text className="font-poppins-medium text-sm text-text-secondary">Saved</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

type ColorSwatchProps = {
  label: string;
  value: string;
  className: string;
};

function ColorSwatch({ label, value, className }: ColorSwatchProps) {
  return (
    <View className="w-[94px] gap-2">
      <View className={`h-16 rounded-tongo-sm ${className}`} />
      <View>
        <Text className="font-poppins-medium text-[11px] uppercase leading-4 text-text-secondary">
          {label}
        </Text>
        <Text className="tongo-text__caption">{value}</Text>
      </View>
    </View>
  );
}
