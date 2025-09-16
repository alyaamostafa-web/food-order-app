import MainHeading from "@/components/main-heading";
import Menu from "@/components/menu";
import { db } from "@/lib/prisma";

async function BestSellers() {
  const bestSellers = await db.product.findMany({
    include: {
      sizes: true,
      extra: true,
    },
  });

  // const bestSellers = [
  //   {
  //     id: crypto.randomUUID(),
  //     name: "Pizza",
  //     description: "this is a pizza",
  //     basePrice: 12,
  //     image: "/assets/images/pizza.png",
  //   },
  //   {
  //     id: crypto.randomUUID(),
  //     name: "Pizza",
  //     description: "this is a pizza",
  //     basePrice: 12,
  //     image: "/assets/images/pizza.png",
  //   },
  //   {
  //     id: crypto.randomUUID(),
  //     name: "Pizza",
  //     description: "this is a pizza",
  //     basePrice: 12,
  //     image: "/assets/images/pizza.png",
  //   },
  //   {
  //     id: crypto.randomUUID(),
  //     name: "Pizza",
  //     description: "this is a pizza",
  //     basePrice: 12,
  //     image: "/assets/images/pizza.png",
  //   },
  // ];
  return (
    <section>
      <div className="container">
        <div className="text-center mb-4">
          <MainHeading subTitle="CheckOut" title="Our Best Sellers" />
        </div>
        <Menu items={bestSellers} />
      </div>
    </section>
  );
}
export default BestSellers;
