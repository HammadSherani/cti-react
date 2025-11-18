import Breadcrumbs from '../../../components/websitePartials/breadcrumb';
import { useSelector, useDispatch } from 'react-redux';
import { Fragment, useCallback, useEffect } from 'react';
import { addToCart, deleteItem, fetchCart } from '../../../store/cart/slice';
import Loading from '../../../components/Loading';
import { deleteCartItem } from '../../../constant/apiRoutes';
import { Icon } from '@iconify/react';
import axios from 'axios';
import { handleError } from '@/utils/function';
import { Link } from 'react-router-dom';
import Thumbnail from '../../../assets/images/vectors/download.png';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';
import { Tab } from '@headlessui/react';

const Cart = () => {
  const { token } = useSelector((state) => state.auth);
  const { cart, loading, shipment, subtotal, total } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const alertOptions = new AlertOptions();

  const getData = useCallback((index) => {
    dispatch(fetchCart({ token, contentType: index + 1 }));
  }, []);

  useEffect(() => {
    getData(0);
  }, [getData]);

  const removeProduct = async (code) => {
    try {
      dispatch(deleteItem(code));
      const { data } = await axios.post(deleteCartItem, { code }, { headers: { Authorization: token } });
      if (data.error === false) {
        Swal.fire(alertOptions.success(data.message));
      }
    } catch (error) {
      handleError(error);
    }
  };

  const handleProductQuantityUpdate = async ({ slug, color, size, quantity, code }) => {
    if (quantity === 0) {
      removeProduct(code);
    } else {
      dispatch(addToCart({ body: { slug, color, size, quantity, contentType: 1 }, token }));
      dispatch(fetchCart({ contentType: 1, token }));
    }
  };

  const handleItemQuantityUpdate = async ({ slug, flavour, size, quantity, code }) => {
    if (quantity === 0) {
      removeProduct(code);
    } else {
      dispatch(addToCart({ body: { slug, flavour, size, quantity, contentType: 2 }, token }));
      dispatch(fetchCart({ contentType: 2, token }));
    }
  };

  return (
    <div className="container my-12">
      <Breadcrumbs currentLink="Cart" />
      <Tab.Group onChange={getData}>
        <Tab.List className={'flex gap-4'}>
          <Tab as={Fragment}>
            {({ selected }) => (
              <button
                className={`text-[11px] text-white xs:text-sm  mb-0 capitalize dark:bg-slate-800 ring-0 foucs:ring-0 focus:outline-none transition duration-150 relative  px-3 py-1 rounded-md ${
                  selected ? 'font-extrabold bg-main hover:bg-primary-600' : 'bg-gray-300 hover:bg-primary-600 font-base'
                }`}
              >
                Products
              </button>
            )}
          </Tab>
          <Tab as={Fragment}>
            {({ selected }) => (
              <button
                className={`text-[11px] text-white xs:text-sm  mb-0 capitalize dark:bg-slate-800 ring-0 foucs:ring-0 focus:outline-none transition duration-150 relative px-3 py-1 rounded-md ${
                  selected ? 'font-extrabold bg-main hover:bg-primary-600' : 'bg-gray-300 hover:bg-primary-600 font-base'
                }`}
              >
                Items
              </button>
            )}
          </Tab>
        </Tab.List>
        <Tab.Panels>
          <Tab.Panel>
            {loading ? (
              <Loading />
            ) : (
              <div>
                <div className="grid grid-cols-12 my-4 lg:gap-8">
                  <div className="relative overflow-x-auto col-span-12 lg:col-span-9 lg:mb-0 mb-10">
                    <table className="w-full text-left rtl:text-right text-gray-500 dark:text-gray-400">
                      <thead className="text-white uppercase bg-main dark:bg-gray-700 dark:text-gray-400">
                        <tr className="">
                          <th scope="col" className="px-6 py-3 font-semibold truncate">
                            Product name
                          </th>
                          <th scope="col" className="px-6 py-3 font-semibold">
                            Color
                          </th>
                          <th scope="col" className="px-6 py-3 font-semibold">
                            Size
                          </th>
                          <th scope="col" className="px-6 py-3 font-semibold">
                            Price
                          </th>
                          <th scope="col" className="px-6 py-3 font-semibold">
                            Quantity
                          </th>
                          <th scope="col" className="px-6 py-3 font-semibold">
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {cart.map((item, index) => (
                          <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700" key={index}>
                            <th scope="row" className="px-6 py-4 font-medium text-gray-900 ">
                              <Link className="whitespace-nowrap flex items-center gap-2" to={`/product/${item.slug}`}>
                                <img src={item?.card} alt={item.name} onError={(e) => (e.target.src = Thumbnail)} className=" w-[60px] rounded-full h-[60px] object-cover " />{' '}
                                {item.name.slice(0, 30)}...
                              </Link>
                            </th>
                            <td className="px-6 py-4">{item?.selectedColor ? item?.selectedColor : '---'}</td>
                            <td className="px-6 py-4">{item?.selectedSize ? item?.selectedSize : '---'}</td>
                            {item.discount === 0 ? <td className="px-6 py-4">{item?.price}</td> : <td className="px-6 py-4">{item?.discountedPrice}</td>}
                            <td className="px-6 py-4 ">
                              <button
                                type="button"
                                onClick={() =>
                                  handleProductQuantityUpdate({
                                    slug: item.slug,
                                    size: item.selectedSize,
                                    color: item.selectedColor,
                                    quantity: item.quantity - 1,
                                    code: item.code,
                                  })
                                }
                              >
                                -
                              </button>{' '}
                              <span className="btn btn-primary py-1 px-2 mx-2">{item.quantity}</span>{' '}
                              <button
                                type="button"
                                onClick={() =>
                                  handleProductQuantityUpdate({
                                    slug: item.slug,
                                    size: item.selectedSize,
                                    color: item.selectedColor,
                                    quantity: item.quantity + 1,
                                    code: item.code,
                                  })
                                }
                              >
                                +
                              </button>
                            </td>
                            <td className="px-6 py-4 space-x-2">
                              <button type="button" className="btn btn-danger p-1" onClick={() => removeProduct(item.code)}>
                                <Icon icon={'fe:trash'} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="col-span-12 lg:col-span-3">
                    <div className="">
                      <h6 className="bg-main text-white py-5 px-4 rounded-t-md font-medium">Shipment</h6>
                      <div className="flex flex-col gap-4 bg-white py-3 px-4 text-xs md:text-sm">
                        <h6 className="mb-4 text-base sm:text-xl">Order Summary</h6>
                        <div className="flex justify-between border-b border-gray-200 pb-1">
                          <span>Total</span>
                          <span>{total}</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-200 pb-1">
                          <span>Shipment Charges</span>
                          <span>{shipment}</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-200 pb-1">
                          <span>Sub Total</span>
                          <span>{subtotal}</span>
                        </div>
                        <Link to={'/checkout'} state={{ contentType: 1 }} className="btn btn-primary self-end">
                          Continue To Checkout
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </Tab.Panel>
        </Tab.Panels>
        <Tab.Panel>
          {loading ? (
            <Loading />
          ) : (
            <div className="grid grid-cols-12 my-4 lg:gap-8">
              <div className="relative overflow-x-auto col-span-12 lg:col-span-9 lg:mb-0 mb-10">
                <table className="w-full text-left rtl:text-right text-gray-500 dark:text-gray-400">
                  <thead className="text-white uppercase bg-main dark:bg-gray-700 dark:text-gray-400">
                    <tr className="">
                      <th scope="col" className="px-6 py-3 font-semibold truncate">
                        Item Name
                      </th>
                      <th scope="col" className="px-6 py-3 font-semibold">
                        Flavour
                      </th>
                      <th scope="col" className="px-6 py-3 font-semibold">
                        Size
                      </th>
                      <th scope="col" className="px-6 py-3 font-semibold">
                        Price
                      </th>
                      <th scope="col" className="px-6 py-3 font-semibold">
                        Quantity
                      </th>
                      <th scope="col" className="px-6 py-3 font-semibold">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.map((item, index) => (
                      <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700" key={index}>
                        <th scope="row" className="px-6 py-4 font-medium text-gray-900 ">
                          <Link className="whitespace-nowrap flex items-center gap-2" to={`/item/${item.slug}`}>
                            <img src={item?.card} alt={item.name} onError={(e) => (e.target.src = Thumbnail)} className=" w-[60px] rounded-full h-[60px] object-cover " />{' '}
                            {item.name.slice(0, 30)}...
                          </Link>
                        </th>
                        <td className="px-6 py-4">{item?.selectedFlavour ? item?.selectedFlavour : '---'}</td>
                        <td className="px-6 py-4">{item?.selectedSize ? item?.selectedSize : '---'}</td>
                        {item.discount === 0 ? <td className="px-6 py-4">{item?.price}</td> : <td className="px-6 py-4">{item?.discountedPrice}</td>}
                        <td className="px-6 py-4 ">
                          <button
                            type="button"
                            onClick={() =>
                              handleItemQuantityUpdate({
                                slug: item.slug,
                                size: item.selectedSize,
                                falvour: item.selectedFlavour,
                                quantity: item.quantity - 1,
                                code: item.code,
                              })
                            }
                          >
                            -
                          </button>{' '}
                          <span className="btn btn-primary py-1 px-2 mx-2">{item.quantity}</span>{' '}
                          <button
                            type="button"
                            onClick={() =>
                              handleItemQuantityUpdate({
                                slug: item.slug,
                                size: item.selectedSize,
                                falvour: item.selectedFlavour,
                                quantity: item.quantity + 1,
                                code: item.code,
                              })
                            }
                          >
                            +
                          </button>
                        </td>
                        <td className="px-6 py-4 space-x-2">
                          <button type="button" className="btn btn-danger p-1" onClick={() => removeProduct(item.code)}>
                            <Icon icon={'fe:trash'} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="col-span-12 lg:col-span-3">
                <div className="">
                  <h6 className="bg-main text-white py-5 px-4 rounded-t-md font-medium">Shipment</h6>
                  <div className="flex flex-col gap-4 bg-white py-3 px-4 text-xs md:text-sm">
                    <h6 className="mb-4 text-base sm:text-xl">Order Summary</h6>
                    <div className="flex justify-between border-b border-gray-200 pb-1">
                      <span>Total</span>
                      <span>{total}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-200 pb-1">
                      <span>Shipment Charges</span>
                      <span>{shipment}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-200 pb-1">
                      <span>Sub Total</span>
                      <span>{subtotal}</span>
                    </div>
                    <Link to={'/checkout'} state={{ contentType: 2 }} className="btn btn-primary self-end">
                      Continue To Checkout
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Tab.Panel>
      </Tab.Group>
    </div>
  );
};

export default Cart;
