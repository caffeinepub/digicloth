const COLOR_MAP: Record<string, string> = {
  Ivory: "#F8F6F0",
  White: "#FFFFFF",
  Beige: "#D4C5A9",
  Black: "#1B1C1E",
  Charcoal: "#3A3B3E",
  Navy: "#1B2A4A",
  "Light Blue": "#A8C8E8",
  Blush: "#F2C4C1",
  Sage: "#9CAF88",
  Camel: "#C19A6B",
  Oatmeal: "#E8DCC8",
  Slate: "#6B7B8D",
  Forest: "#3D6147",
  Stone: "#B0A090",
  Olive: "#6B7A4A",
  Tan: "#C8A882",
  Burgundy: "#7A1E2E",
  Ecru: "#F5F0E8",
};

interface ColorSwatchProps {
  colors: string[];
  selected: string;
  onSelect: (color: string) => void;
}

export function ColorSwatch({ colors, selected, onSelect }: ColorSwatchProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {colors.map((color) => {
        const hex = COLOR_MAP[color] || "#999";
        const isSelected = selected === color;
        const isLight = ["Ivory", "White", "Ecru", "Oatmeal"].includes(color);
        return (
          <button
            key={color}
            onClick={() => onSelect(color)}
            title={color}
            className={`relative w-7 h-7 rounded-full transition-all duration-200 focus-gold ${
              isSelected
                ? "ring-2 ring-offset-2 ring-gold scale-110"
                : "hover:scale-105"
            } ${isLight ? "border border-gray-200" : ""}`}
            style={{ backgroundColor: hex }}
            data-ocid={`color.${color.toLowerCase().replace(/\s/g, "_")}.toggle`}
          />
        );
      })}
    </div>
  );
}
