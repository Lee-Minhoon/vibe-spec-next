"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type OptionSelectProps<TValue extends string> = {
  options: { value: TValue; label: string }[];
  value: TValue;
  onChange: (value: TValue) => void;
  id?: string;
  className?: string;
  "aria-label"?: string;
};

function OptionSelect<TValue extends string>({
  options,
  value,
  onChange,
  id,
  className,
  "aria-label": ariaLabel,
}: OptionSelectProps<TValue>) {
  return (
    <Select
      items={options}
      value={value}
      onValueChange={(selected) => {
        if (selected !== null) {
          onChange(selected);
        }
      }}
    >
      <SelectTrigger id={id} aria-label={ariaLabel} className={className}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export { OptionSelect };
export type { OptionSelectProps };
