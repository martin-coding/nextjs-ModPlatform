"use client"

import { useQueryState } from "nuqs"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"

type Option = {
  label: string
  value: string
}

export function SortSelect({
  urlKey,
  options,
  defaultValue,
}: {
  urlKey: string
  options: Option[]
  defaultValue: string
}) {
  const [selected, setSelected] = useQueryState(urlKey, {
    defaultValue,
    shallow: false,
  })

  return (
    <NativeSelect
      className="shrink-0"
      value={selected}
      onChange={(e) => setSelected(e.target.value)}
    >
      {options.map((opt) => (
        <NativeSelectOption key={opt.value} value={opt.value}>
          {opt.label}
        </NativeSelectOption>
      ))}
    </NativeSelect>
  )
}
