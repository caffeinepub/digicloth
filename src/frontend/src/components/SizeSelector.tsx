interface SizeSelectorProps {
  sizes: string[];
  selected: string;
  onSelect: (size: string) => void;
}

export function SizeSelector({ sizes, selected, onSelect }: SizeSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {sizes.map((size) => (
        <button
          key={size}
          onClick={() => onSelect(size)}
          className={`px-3 py-1.5 rounded-full text-sm font-medium font-jakarta border transition-all duration-200
            ${
              selected === size
                ? "bg-gold text-white border-gold shadow-gold"
                : "bg-white text-gray-700 border-gray-200 hover:border-gold hover:text-gold"
            }`}
          data-ocid={`size.${size.toLowerCase().replace(/\s/g, "_")}.toggle`}
        >
          {size}
        </button>
      ))}
    </div>
  );
}
