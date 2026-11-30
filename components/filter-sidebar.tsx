"use client"

import * as React from "react"
import { useQueryState } from "nuqs"
import { modSearchParams } from "@/lib/searchParams"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Category, Tag } from "@/generated/prisma/client"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Separator } from "@/components/ui/separator"
import { FilterSection } from "@/components/filter-section"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox"

const contents = [
  {
    id: "1",
    name: "Show adult content",
    slug: "adult",
  },
  {
    id: "2",
    name: "Show AI Images",
    slug: "ai",
  },
]

export default function FilterSidebar({
  categories,
  tags,
}: {
  categories: Category[]
  tags: Tag[]
}) {
  const includesAnchor = useComboboxAnchor()
  const excludesAnchor = useComboboxAnchor()

  const [selectedCategories, setSelectedCategories] = useQueryState(
    "category",
    modSearchParams.category.withOptions({ shallow: false })
  )

  const [includedTags, setIncludedTags] = useQueryState(
    "tag",
    modSearchParams.tag.withOptions({ shallow: false })
  )

  const [excludedTags, setExcludedTags] = useQueryState(
    "excludedTag",
    modSearchParams.excludedTag.withOptions({ shallow: false })
  )

  const [selectedContent, setSelectedContent] = React.useState<string[]>([])

  const [dateRange, setDateRange] = useQueryState(
    "timeRange",
    modSearchParams.timeRange.withOptions({ shallow: false })
  )

  const tagSlugs = tags.map((tag) => tag.slug)
  const tagNames = new Map(tags.map((tag) => [tag.slug, tag.name]))

  return (
    <aside
      className="w-full shrink-0 rounded bg-card p-4 lg:w-64"
      aria-label="Filters"
    >
      <h3 className="mb-4 text-lg font-semibold">Filters</h3>

      <FilterSection title="Category">
        <div className="max-h-64 space-y-2 overflow-y-auto pr-2">
          {categories.map((category) => (
            <FieldGroup key={category.id}>
              <Field orientation="horizontal">
                <Checkbox
                  id={`category-${category.id}`}
                  checked={selectedCategories.includes(category.slug)}
                  onCheckedChange={(checked) => {
                    setSelectedCategories((current) =>
                      checked
                        ? [...current, category.slug]
                        : current.filter((slug) => slug !== category.slug)
                    )
                  }}
                />
                <FieldLabel htmlFor={`category-${category.id}`}>
                  {category.name}
                </FieldLabel>
              </Field>
            </FieldGroup>
          ))}
        </div>
      </FilterSection>

      <Separator className="my-4" />

      <FilterSection title="Tags">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-xs tracking-wide text-muted-foreground uppercase">
              Includes
            </Label>

            <Combobox
              multiple
              autoHighlight
              items={tagSlugs.filter((slug) => !excludedTags.includes(slug))}
              value={includedTags}
              onValueChange={(value) => setIncludedTags(value)}
            >
              <ComboboxChips ref={includesAnchor} className="w-full">
                <ComboboxValue>
                  {(values) => (
                    <React.Fragment>
                      {values.map((slug: string) => (
                        <ComboboxChip key={slug}>
                          {tagNames.get(slug) ?? slug}
                        </ComboboxChip>
                      ))}
                      <ComboboxChipsInput
                        placeholder={
                          values.length === 0 ? "Select tags..." : ""
                        }
                      />
                    </React.Fragment>
                  )}
                </ComboboxValue>
              </ComboboxChips>

              <ComboboxContent anchor={includesAnchor}>
                <ComboboxEmpty>No tags found.</ComboboxEmpty>
                <ComboboxList>
                  {(slug) => (
                    <ComboboxItem key={slug} value={slug}>
                      {tagNames.get(slug) ?? slug}
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </div>

          <div className="space-y-2">
            <Label className="text-xs tracking-wide text-muted-foreground uppercase">
              Excludes
            </Label>

            <Combobox
              multiple
              autoHighlight
              items={tagSlugs.filter((slug) => !includedTags.includes(slug))}
              value={excludedTags}
              onValueChange={(value) => setExcludedTags(value)}
            >
              <ComboboxChips ref={excludesAnchor} className="w-full">
                <ComboboxValue>
                  {(values) => (
                    <React.Fragment>
                      {values.map((slug: string) => (
                        <ComboboxChip key={slug}>
                          {tagNames.get(slug) ?? slug}
                        </ComboboxChip>
                      ))}
                      <ComboboxChipsInput
                        placeholder={
                          values.length === 0 ? "Select tags..." : ""
                        }
                      />
                    </React.Fragment>
                  )}
                </ComboboxValue>
              </ComboboxChips>

              <ComboboxContent anchor={excludesAnchor}>
                <ComboboxEmpty>No tags found.</ComboboxEmpty>
                <ComboboxList>
                  {(slug) => (
                    <ComboboxItem key={slug} value={slug}>
                      {tagNames.get(slug) ?? slug}
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </div>
        </div>
      </FilterSection>

      <Separator className="my-4" />

      <FilterSection title="Content options" defaultOpen={false}>
        <div className="space-y-2">
          {contents.map((content) => (
            <FieldGroup key={content.id}>
              <Field orientation="horizontal">
                <Checkbox
                  id={`content-${content.id}`}
                  checked={selectedContent.includes(content.slug)}
                  onCheckedChange={(checked) => {
                    setSelectedContent((current) =>
                      checked
                        ? [...current, content.slug]
                        : current.filter((slug) => slug !== content.slug)
                    )
                  }}
                />
                <FieldLabel htmlFor={`content-${content.id}`}>
                  {content.name}
                </FieldLabel>
              </Field>
            </FieldGroup>
          ))}
        </div>
      </FilterSection>

      <Separator className="my-4" />

      <FilterSection title="Date Published">
        <RadioGroup
          value={dateRange}
          onValueChange={(value) => setDateRange(value)}
          className="space-y-2"
        >
          {[
            { value: "all", label: "All time" },
            { value: "week", label: "Past week" },
            { value: "month", label: "Past month" },
            { value: "year", label: "Past year" },
            { value: "custom", label: "Custom range" },
          ].map((option) => (
            <div key={option.value} className="flex items-center gap-2">
              <RadioGroupItem
                value={option.value}
                id={`date-${option.value}`}
                disabled={option.value === "custom"}
              />
              <Label
                htmlFor={`date-${option.value}`}
                className="cursor-pointer font-normal"
              >
                {option.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </FilterSection>
    </aside>
  )
}
