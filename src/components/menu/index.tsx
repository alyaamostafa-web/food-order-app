import MenuItem from "./MenuItem";
import { ProductWithRealtions } from "@/types/product";

function Menu({ items }: { items: ProductWithRealtions[] }) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {items.map((item) => (
        <MenuItem key={item.id} item={item} />
      ))}
    </ul>
  );
}
export default Menu;
