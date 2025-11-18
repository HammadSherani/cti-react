/* eslint-disable no-unused-vars */
import { useParams, useNavigate, Link } from 'react-router-dom';
import Card from '../../../components/ui/Card';
import { Icon } from '@iconify/react';

import { useEffect, useMemo, useState } from 'react';
import Dropdown from '@/components/ui/Dropdown';
import { Menu } from '@headlessui/react';
import { useTable, useRowSelect, useSortBy, useGlobalFilter, usePagination } from 'react-table';
import { handleError } from '../../../utils/function';
import axios from 'axios';
import { getSellerOrderInfo, updateOrderStatus } from '../../../constant/apiRoutes';
import { useSelector } from 'react-redux';
import moment from 'moment';
import DashboardLoader from '../../../components/DashboardLoader';
import Tooltip from '../../../components/ui/Tooltip';
import { cartItemStatus } from '../../../constant/contants';
import Swal from 'sweetalert2';
import AlertOptions from '../../../utils/AlertOptions';

const COLUMNS = [
  {
    Header: 'Id',
    accessor: 'id',
    Cell: (row) => {
      return <span>#{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'Name',
    accessor: 'name',
    Cell: (row) => {
      return (
        <div className="flex items-center gap-4">
          <span>
            <img className="w-12 h-12 rounded-full" src={row.row.original.card} />
          </span>{' '}
          {row?.cell?.value}
        </div>
      );
    },
  },
  {
    Header: 'Color',
    accessor: 'color',
    Cell: (row) => {
      return <span>{row?.cell?.value || '---'}</span>;
    },
  },
  {
    Header: 'Size',
    accessor: 'size',
    Cell: (row) => {
      return <span>{row?.cell?.value || '---'}</span>;
    },
  },
  {
    Header: 'Price',
    accessor: 'price',
    Cell: (row) => {
      return <span>{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'Quantity',
    accessor: 'quantity',
    Cell: (row) => {
      return <span>{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'Total',
    accessor: 'total',
    Cell: (row) => {
      return <span>{row?.row?.original?.price * row?.row?.original?.quantity}</span>;
    },
  },
  {
    Header: 'In-Stock',
    accessor: 'stock',
    Cell: (row) => {
      return <span>{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'Status',
    accessor: 'sellerStatus',
    Cell: (row) => (
      <span className="block w-full">
        <span className={` inline-block px-3 min-w-[90px] text-center mx-auto py-1 rounded-[999px] bg-opacity-25 ${cartItemStatus[row?.cell?.value]?.className}`}>
          {cartItemStatus[row?.cell?.value]?.title}
        </span>
      </span>
    ),
  },
  // {
  //   Header: 'action',
  //   accessor: 'action',
  //   Cell: (row) => {
  //     return (
  //       <div>
  //         <Dropdown
  //           classMenuItems="right-0 w-[140px] top-[110%] "
  //           label={
  //             <span className="text-xl text-center block w-full">
  //               <Icon icon="heroicons-outline:dots-vertical" />
  //             </span>
  //           }
  //         >
  //           <div className="divide-y divide-slate-100 dark:divide-slate-800">
  //             <Menu.Item>
  //               <Link
  //                 to={`/dashboard/user/order/cart/${Math.round(Math.random() * 100000)}/review`}
  //                 className={`
  //                 ${'hover:bg-slate-900 hover:text-white dark:hover:bg-slate-600 dark:hover:bg-opacity-50'}
  //                  w-full border-b border-b-gray-500 border-opacity-10 px-4 py-2 text-sm  last:mb-0 cursor-pointer
  //                  first:rounded-t last:rounded-b flex  space-x-2 items-center rtl:space-x-reverse `}
  //               >
  //                 <span className="text-base">
  //                   <Icon icon={'ic:outline-rate-review'} />
  //                 </span>
  //                 <span className="w-[100%] truncate">Review Item</span>
  //               </Link>
  //             </Menu.Item>
  //           </div>
  //         </Dropdown>
  //       </div>
  //     );
  //   },
  // },
];

const OrderInfo = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);
  const columns = useMemo(() => COLUMNS, []);
  const [data, setData] = useState([]);
  const [orderData, setOrderData] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const alertOptions = new AlertOptions();

  useEffect(() => {
    const controller = new AbortController();
    const getData = async () => {
      setIsLoading(true);
      try {
        const { data } = await axios.post(getSellerOrderInfo, { orderId: id }, { headers: { Authorization: token } });
        if (data.error === false) {
          setData(data?.data?.cart || []);
          setOrderData(data?.data?.data);
        }
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoading(false);
      }
    };
    getData();
    return () => controller.abort();
  }, []);

  const handleStatus = async (code, status) => {
    const controller = new AbortController();
    try {
      const { data } = await axios.post(updateOrderStatus, { code, sellerStatus: status }, { headers: { Authorization: token }, signal: controller.signal });
      if (data?.error === false) {
        Swal.fire(alertOptions.success(data.message));
        setData((prev) => prev.map((item) => (item.code === code ? { ...item, sellerStatus: status } : item)));
      } else {
        Swal.fire(alertOptions.error(data.message));
      }
    } catch (error) {
      handleError(error);
    }
  };

  const tableInstance = useTable(
    {
      columns,
      data,
    },

    useGlobalFilter,
    useSortBy,
    usePagination,
    useRowSelect,
    (hooks) => {
      hooks.visibleColumns.push((columns) => [
        ...columns,
        {
          Header: 'Action',
          accessor: 'action',
          Cell: (row) => (
            <>
              <div className="flex space-x-2">
                {row.row.original.sellerStatus === 0 && (
                  <Tooltip content={'Confirm'} placement="top" arrow animation="shift-away" theme="primary">
                    <button className="action-btn" type="button" onClick={() => handleStatus(row?.row?.original?.code, 1)}>
                      <Icon icon="line-md:confirm" />
                    </button>
                  </Tooltip>
                )}
                {(row.row.original.sellerStatus === 0 || row.row.original.sellerStatus === 1) && (
                  <Tooltip content={'Cancel'} placement="top" arrow animation="shift-away" theme="primary">
                    <button className="action-btn" type="button" onClick={() => handleStatus(row?.row?.original?.code, 2)}>
                      <Icon icon="iconoir:cancel" />
                    </button>
                  </Tooltip>
                )}
                {row.row.original.sellerStatus === 1 && (
                  <Tooltip content={'Dispatch'} placement="top" arrow animation="shift-away" theme="primary">
                    <button className="action-btn" type="button" onClick={() => handleStatus(row?.row?.original?.code, 3)}>
                      <Icon icon="iconamoon:delivery-duotone" />
                    </button>
                  </Tooltip>
                )}
                {row.row.original.sellerStatus === 3 && (
                  <Tooltip content={'Delivered'} placement="top" arrow animation="shift-away" theme="primary">
                    <button className="action-btn" type="button" onClick={() => handleStatus(row?.row?.original?.code, 4)}>
                      <Icon icon="hugeicons:package-delivered" />
                    </button>
                  </Tooltip>
                )}
              </div>
            </>
          ),
        },
      ]);
    },
  );
  const { getTableProps, getTableBodyProps, headerGroups, page, nextPage, previousPage, canNextPage, canPreviousPage, pageOptions, state, gotoPage, prepareRow } = tableInstance;

  const { pageIndex } = state;
  return (
    <>
      {isLoading ? (
        <DashboardLoader />
      ) : (
        <div className="flex flex-col gap-4">
          <div className="bg-white rounded-md flex justify-between items-center p-4">
            <span className="font-semibold text-lg">Order # {id}</span>
            <button className="btn btn-primary p-2" type="button" onClick={() => navigate(-1)}>
              <Icon icon={'uil:arrow-left'} width={24} />
            </button>
          </div>
          <div className="grid grid-cols-12 gap-4">
            <Card bodyClass="p-4 lg:p-6" title={'Customer Info'} className="col-span-12 md:col-span-8">
              <div className="flex flex-col gap-1 text-xs xs:text-sm">
                <div className="border-b flex justify-between py-1 lg:py-2">
                  <span className="font-medium lg:font-semibold">Name</span>
                  <span className="lg:font-medium">{`${orderData?.firstName} ${orderData?.lastName}`}</span>
                </div>
                <div className="border-b flex justify-between py-1 lg:py-2">
                  <span className="font-medium lg:font-semibold">Email</span>
                  <span className="lg:font-medium">{orderData?.email}</span>
                </div>
                <div className="border-b flex justify-between py-1 lg:py-2">
                  <span className="font-medium lg:font-semibold">Phone</span>
                  <span className="lg:font-medium">{orderData?.phone}</span>
                </div>
              </div>
            </Card>
            <Card bodyClass="p-4 lg:p-6" title={'Delivery'} className="col-span-12 md:col-span-4">
              <div className="flex flex-col gap-1 text-xs xs:text-sm">
                <div className="border-b flex justify-between py-1 lg:py-2">
                  <span className="font-medium lg:font-semibold">Country</span>
                  <span className="lg:font-medium">{orderData?.country}</span>
                </div>
                <div className="border-b flex justify-between py-1 lg:py-2">
                  <span className="font-medium lg:font-semibold">State</span>
                  <span className="lg:font-medium">{orderData?.state}</span>
                </div>
                <div className="border-b flex justify-between py-1 lg:py-2">
                  <span className="font-medium lg:font-semibold">City</span>
                  <span className="lg:font-medium">{orderData?.city}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium lg:font-semibold">Address</span>
                  <span className="lg:font-medium">{orderData?.address?.slice(0, 20)}</span>
                </div>
              </div>
            </Card>
            <Card bodyClass="p-4 lg:p-6" title={'Order Info'} className="col-span-12 md:col-span-8">
              <div className="flex flex-col gap-1 text-xs xs:text-sm">
                <div className="border-b flex justify-between py-1 lg:py-2">
                  <span className="font-medium lg:font-semibold">Order ID</span>
                  <span className="lg:font-medium">#{id}</span>
                </div>
                <div className="border-b flex justify-between py-1 lg:py-2">
                  <span className="font-medium lg:font-semibold">Status</span>
                  <span className="lg:font-medium">{orderData?.status}</span>
                </div>
                <div className="border-b flex justify-between py-1 lg:py-2">
                  <span className="font-medium lg:font-semibold">Date & Time</span>
                  <span className="lg:font-medium">{moment(orderData?.time).format('DD/MM/YYYY hh:mm A')}</span>
                </div>
                {/* <div className="border-b flex justify-between py-1 lg:py-2">
              <span className="font-medium lg:font-semibold">Coupon</span>
              <span className="lg:font-medium">Not Applied</span>
            </div> */}
              </div>
            </Card>
            <Card bodyClass="p-4 lg:p-6" title={'Payment'} className="col-span-12 md:col-span-4">
              <div className="flex flex-col gap-1 text-xs xs:text-sm">
                <div className="border-b flex justify-between py-1 lg:py-2">
                  <span className="font-medium lg:font-semibold">Total</span>
                  <span className="lg:font-medium">{orderData?.total}</span>
                </div>
                {/* <div className="border-b flex justify-between py-1 lg:py-2">
              <span className="font-medium lg:font-semibold">Discount</span>
              <span className="lg:font-medium">0%</span>
            </div> */}
                {/* <div className="border-b flex justify-between py-1 lg:py-2">
              <span className="font-medium lg:font-semibold">Save</span>
              <span className="lg:font-medium">Rs 0</span>
            </div> */}
                <div className="border-b flex justify-between py-1 lg:py-2">
                  <span className="font-medium lg:font-semibold">Shipment</span>
                  <span className="lg:font-medium">{orderData?.shipment}</span>
                </div>
                <div className="border-b flex justify-between py-1 lg:py-2">
                  <span className="font-medium lg:font-semibold">Sub Total</span>
                  <span className="lg:font-medium">{orderData?.total + orderData?.shipment}</span>
                </div>
              </div>
            </Card>
          </div>
          <Card noborder>
            <div className="md:flex justify-between items-center mb-6">
              <h4 className="card-title">Items</h4>
              <div></div>
            </div>
            <div className="overflow-x-auto -mx-6">
              <div className="inline-block min-w-full align-middle">
                <div className="overflow-hidden ">
                  <table className="min-w-full divide-y divide-slate-100 table-fixed dark:divide-slate-700" {...getTableProps}>
                    <thead className=" border-t border-slate-100 dark:border-slate-800">
                      {headerGroups.map((headerGroup, index) => (
                        <tr {...headerGroup.getHeaderGroupProps()} key={index}>
                          {headerGroup.headers.map((column, index) => (
                            <th {...column.getHeaderProps(column.getSortByToggleProps())} scope="col" className=" table-th " key={index}>
                              {column.render('Header')}
                              <span>{column.isSorted ? (column.isSortedDesc ? ' 🔽' : ' 🔼') : ''}</span>
                            </th>
                          ))}
                        </tr>
                      ))}
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-100 dark:bg-slate-800 dark:divide-slate-700" {...getTableBodyProps}>
                      {page.map((row, index) => {
                        prepareRow(row);
                        return (
                          <tr {...row.getRowProps()} key={index}>
                            {row.cells.map((cell, index) => {
                              return (
                                <td {...cell.getCellProps()} className="table-td" key={index}>
                                  {cell.render('Cell')}
                                </td>
                              );
                            })}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div className="md:flex md:space-y-0 space-y-5 justify-between mt-6 items-center">
              <div className=" flex items-center space-x-3 rtl:space-x-reverse">
                <span className=" flex space-x-2  rtl:space-x-reverse items-center">
                  <span className=" text-sm font-medium text-slate-600 dark:text-slate-300">Go</span>
                  <span>
                    <input
                      type="number"
                      className=" form-control py-2"
                      defaultValue={pageIndex + 1}
                      onChange={(e) => {
                        const pageNumber = e.target.value ? Number(e.target.value) - 1 : 0;
                        gotoPage(pageNumber);
                      }}
                      style={{ width: '50px' }}
                    />
                  </span>
                </span>
                <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  Page{' '}
                  <span>
                    {pageIndex + 1} of {pageOptions.length}
                  </span>
                </span>
              </div>
              <ul className="flex items-center  space-x-3  rtl:space-x-reverse">
                <li className="text-xl leading-4 text-slate-900 dark:text-white rtl:rotate-180">
                  <button className={` ${!canPreviousPage ? 'opacity-50 cursor-not-allowed' : ''}`} onClick={() => previousPage()} disabled={!canPreviousPage}>
                    <Icon icon="heroicons-outline:chevron-left" />
                  </button>
                </li>
                {pageOptions.map((page, pageIdx) => (
                  <li key={pageIdx}>
                    <button
                      href="#"
                      aria-current="page"
                      className={` ${
                        pageIdx === pageIndex
                          ? 'bg-slate-900 dark:bg-slate-600  dark:text-slate-200 text-white font-medium '
                          : 'bg-slate-100 dark:bg-slate-700 dark:text-slate-400 text-slate-900  font-normal  '
                      }    text-sm rounded leading-[16px] flex h-6 w-6 items-center justify-center transition-all duration-150`}
                      onClick={() => gotoPage(pageIdx)}
                    >
                      {page + 1}
                    </button>
                  </li>
                ))}
                <li className="text-xl leading-4 text-slate-900 dark:text-white rtl:rotate-180">
                  <button className={` ${!canNextPage ? 'opacity-50 cursor-not-allowed' : ''}`} onClick={() => nextPage()} disabled={!canNextPage}>
                    <Icon icon="heroicons-outline:chevron-right" />
                  </button>
                </li>
              </ul>
            </div>
          </Card>
        </div>
      )}
    </>
  );
};

export default OrderInfo;
