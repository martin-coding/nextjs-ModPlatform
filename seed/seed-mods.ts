import { prisma } from "@/lib/prisma"
import { modData } from "@/seed/mods"

export async function seedMods() {
  const games = await prisma.game.findMany()
  const categories = await prisma.category.findMany()
  const users = await prisma.user.findMany()
  const tags = await prisma.tag.findMany()

  const gameMap = new Map(games.map((game) => [game.slug, game]))

  const categoryMap = new Map(
    categories.map((category) => [
      `${category.gameId}:${category.slug}`,
      category,
    ])
  )

  const userMap = new Map(users.map((user) => [user.username, user]))

  for (const mod of modData) {
    const game = gameMap.get(mod.gameSlug)

    if (!game) {
      throw new Error(`Game not found: ${mod.gameSlug}`)
    }

    const category = categoryMap.get(`${game.id}:${mod.categorySlug}`)

    if (!category) {
      throw new Error(
        `Category not found: ${mod.categorySlug} for ${mod.gameSlug}`
      )
    }

    const user = userMap.get(mod.username)

    if (!user) {
      throw new Error(`User not found: ${mod.username}`)
    }

    const shuffledTags = [...tags].sort(() => Math.random() - 0.5)

    const selectedTags = shuffledTags.slice(
      0,
      Math.floor(Math.random() * 3) + 2
    )

    await prisma.mod.create({
      data: {
        title: mod.title,
        slug: mod.slug,
        descriptionShort: mod.descriptionShort,
        status: mod.status,

        game: {
          connect: { id: game.id },
        },

        category: {
          connect: { id: category.id },
        },

        user: {
          connect: { id: user.id },
        },

        tags: {
          connect: selectedTags.map((tag) => ({
            id: tag.id,
          })),
        },
      },
    })
  }
}
