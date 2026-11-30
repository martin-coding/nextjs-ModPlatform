import { Prisma } from "@/generated/prisma/client"

export const minecraftCategories: Prisma.CategoryCreateInput[] = [
  {
    name: "Adventure",
    slug: "adventure",
    game: {
      connect: {
        slug: "minecraft",
      },
    },
  },
  {
    name: "Cursed",
    slug: "cursed",
    game: {
      connect: {
        slug: "minecraft",
      },
    },
  },
  {
    name: "Decoration",
    slug: "decoration",
    game: {
      connect: {
        slug: "minecraft",
      },
    },
  },
  {
    name: "Economy",
    slug: "economy",
    game: {
      connect: {
        slug: "minecraft",
      },
    },
  },
  {
    name: "Equipment",
    slug: "equipment",
    game: {
      connect: {
        slug: "minecraft",
      },
    },
  },
  {
    name: "Food",
    slug: "food",
    game: {
      connect: {
        slug: "minecraft",
      },
    },
  },
  {
    name: "Game Mechanics",
    slug: "game-mechanics",
    game: {
      connect: {
        slug: "minecraft",
      },
    },
  },
  {
    name: "Library",
    slug: "library",
    game: {
      connect: {
        slug: "minecraft",
      },
    },
  },
  {
    name: "Magic",
    slug: "magic",
    game: {
      connect: {
        slug: "minecraft",
      },
    },
  },
  {
    name: "Management",
    slug: "management",
    game: {
      connect: {
        slug: "minecraft",
      },
    },
  },
  {
    name: "Minigame",
    slug: "minigame",
    game: {
      connect: {
        slug: "minecraft",
      },
    },
  },
  {
    name: "Mobs",
    slug: "mobs",
    game: {
      connect: {
        slug: "minecraft",
      },
    },
  },
  {
    name: "Optimization",
    slug: "optimization",
    game: {
      connect: {
        slug: "minecraft",
      },
    },
  },
  {
    name: "Social",
    slug: "social",
    game: {
      connect: {
        slug: "minecraft",
      },
    },
  },
  {
    name: "Storage",
    slug: "storage",
    game: {
      connect: {
        slug: "minecraft",
      },
    },
  },
  {
    name: "Technology",
    slug: "technology",
    game: {
      connect: {
        slug: "minecraft",
      },
    },
  },
  {
    name: "Transportation",
    slug: "transportation",
    game: {
      connect: {
        slug: "minecraft",
      },
    },
  },
  {
    name: "Utility",
    slug: "utility",
    game: {
      connect: {
        slug: "minecraft",
      },
    },
  },
  {
    name: "World Generation",
    slug: "worldgen",
    game: {
      connect: {
        slug: "minecraft",
      },
    },
  },
]
