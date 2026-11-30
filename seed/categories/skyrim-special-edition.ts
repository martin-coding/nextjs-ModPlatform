import { Prisma } from "@/generated/prisma/client"

export const skyrimseCategories: Prisma.CategoryCreateInput[] = [
  {
    name: "Alchemy",
    slug: "alchemy",
    game: {
      connect: {
        slug: "skyrim-special-edition",
      },
    },
  },
  {
    name: "Animations",
    slug: "animations",
    game: {
      connect: {
        slug: "skyrim-special-edition",
      },
    },
  },
  {
    name: "Armor",
    slug: "armor",
    game: {
      connect: {
        slug: "skyrim-special-edition",
      },
    },
  },
  {
    name: "Audio",
    slug: "audio",
    game: {
      connect: {
        slug: "skyrim-special-edition",
      },
    },
  },
  {
    name: "Body and Face",
    slug: "body-face",
    game: {
      connect: {
        slug: "skyrim-special-edition",
      },
    },
  },
  {
    name: "Bug Fixed",
    slug: "bugfixes",
    game: {
      connect: {
        slug: "skyrim-special-edition",
      },
    },
  },
  {
    name: "Clothing and Accessoires",
    slug: "clothing-and-accessoires",
    game: {
      connect: {
        slug: "skyrim-special-edition",
      },
    },
  },
  {
    name: "Follower",
    slug: "follower",
    game: {
      connect: {
        slug: "skyrim-special-edition",
      },
    },
  },
  {
    name: "Hair",
    slug: "hair",
    game: {
      connect: {
        slug: "skyrim-special-edition",
      },
    },
  },
  {
    name: "Locations",
    slug: "locations",
    game: {
      connect: {
        slug: "skyrim-special-edition",
      },
    },
  },
  {
    name: "Modders Resources",
    slug: "modders-resources",
    game: {
      connect: {
        slug: "skyrim-special-edition",
      },
    },
  },
  {
    name: "Models and Textures",
    slug: "models-textures",
    game: {
      connect: {
        slug: "skyrim-special-edition",
      },
    },
  },
  {
    name: "NPC",
    slug: "npc",
    game: {
      connect: {
        slug: "skyrim-special-edition",
      },
    },
  },
  {
    name: "Quests",
    slug: "quests",
    game: {
      connect: {
        slug: "skyrim-special-edition",
      },
    },
  },
  {
    name: "User Interface",
    slug: "user-interface",
    game: {
      connect: {
        slug: "skyrim-special-edition",
      },
    },
  },
  {
    name: "Weapons",
    slug: "weapons",
    game: {
      connect: {
        slug: "skyrim-special-edition",
      },
    },
  },
]
