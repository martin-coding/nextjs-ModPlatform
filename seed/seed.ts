import { prisma } from "@/lib/prisma"
import { gameData } from "@/seed/games"
import { categoryData } from "@/seed/categories"
import { minecraftCategories } from "@/seed/categories/minecraft"
import { skyrimseCategories } from "@/seed/categories/skyrim-special-edition"
import { userData } from "@/seed/users"
import { tagData } from "@/seed/tags"
import { seedMods } from "@/seed/seed-mods"

export async function main() {
  await prisma.game.createMany({
    data: gameData,
  })

  for (const category of [
    ...categoryData,
    ...minecraftCategories,
    ...skyrimseCategories,
  ]) {
    await prisma.category.create({
      data: category,
    })
  }

  await prisma.user.createMany({
    data: userData,
  })

  await prisma.tag.createMany({
    data: tagData,
  })

  await seedMods()
}

main()
