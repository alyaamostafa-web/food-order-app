import { Prisma } from "@prisma/client";

export type ProductWithRealtions = Prisma.ProductGetPayload<{
  include: {
    sizes: true;
    extra: true;
  };
}>;
