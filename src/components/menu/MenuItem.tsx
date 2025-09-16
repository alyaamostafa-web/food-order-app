import { formatCurrency } from "@/lib/formatters";
import Image from "next/image";
import AddToCartButton from "./AddToCartButton";
import { ProductWithRealtions } from "@/types/product";

function MenuItem({ item }: { item: ProductWithRealtions }) {
  return (
    <li className="bg-gray-100 p-6">
      <div className="relative w-48 h-48 mx-auto ">
        <Image src={item.image} alt={item.name} fill className="object-cover" />
      </div>
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-semibold text-xl my-3">{item.name}</h4>
        <strong className="text-accent">
          {formatCurrency(item.basePrice)}
        </strong>
      </div>
      <p className="text-gray-500 text-sm line-clamp-3">{item.description}</p>
      <AddToCartButton item={item} />
    </li>
  );
}
export default MenuItem;
