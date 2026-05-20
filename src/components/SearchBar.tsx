type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function SearchBar({ value, onChange }: Props) {
  return (
    <input
      className="border p-2 w-full mt-4"
      placeholder="Search recipes..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}