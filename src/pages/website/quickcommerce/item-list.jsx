/* eslint-disable react/prop-types */
import ProductCardSkeleton from '../../../components/websitePartials/productCard/skeleton';
import ItemCard from '../../../components/websitePartials/itemCard';

const ItemList = ({ items, loading, handleWishlist, name }) => (
  <div className="w-full flex flex-col gap-2">
    <div className="xs:container grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5  gap-2 xs:gap-4  py-4 w-[100%] overflow-hidden">
      {loading
        ? Array.from({ length: 5 }).map((_, index) => <ProductCardSkeleton key={index} />)
        : items?.map((item, index) => <ItemCard key={index} index={index} item={item} allData={items} handleWishlist={handleWishlist} name={name} />)}
    </div>
  </div>
);

export default ItemList;
