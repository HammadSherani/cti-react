import { useParams, useNavigate } from 'react-router-dom';
import Card from '../../../components/ui/Card';
import { Icon } from '@iconify/react';

import { useEffect, useMemo, useState } from 'react';
import { useTable, useRowSelect, useSortBy, useGlobalFilter, usePagination } from 'react-table';
import { handleError, priceFormater } from '../../../utils/function';
import axios from 'axios';
import { getResellerOrderInfo, updateResellerOrderStatus } from '../../../constant/apiRoutes';
import { useSelector } from 'react-redux';
import DashboardLoader from '../../../components/DashboardLoader';
import moment from 'moment';
import { orderItemColumn } from '../../../constant/columns';
import Tooltip from '../../../components/ui/Tooltip';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';

const OrderInfo = () => {
  const { code } = useParams();
  const { token } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const columns = useMemo(() => orderItemColumn, []);
  const [data, setData] = useState([]);
  const [cart, setCart] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const alertOptions = new AlertOptions();

  useEffect(() => {
    const controller = new AbortController();
    const getData = async () => {
      try {
        setIsLoading(true);
        const { data } = await axios.post(getResellerOrderInfo, { orderId: code }, { headers: { Authorization: token }, signal: controller.signal });
        if (data.error === false) {
          setCart(data.data.data || {});
          setData(data.data.cart || []);
        }
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoading(false);
      }
    };
    getData();
    return () => controller.abort();
  }, [token, code]);

  const handleStatusUpdate = async ({ code, status }) => {
    try {
      if (!code || !status) {
        throw new Error('Invalid Parameters');
      }
      setData((prev) =>
        prev.map((item) => {
          if (item.code === code) {
            return {
              ...item,
              sellerStatus: status,
            };
          }
          return item;
        }),
      );
      const { data } = await axios.post(updateResellerOrderStatus, { code, sellerStatus: status }, { headers: { Authorization: token } });
      if (data.error === false) {
        Swal.fire(alertOptions.success(data.message));
      }
    } catch (error) {
      console.error(error);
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
          Header: 'action',
          accessor: 'action',
          Cell: (row) => {
            return (
              <>
                <div className="flex space-x-2">
                  {row.row.original.sellerStatus === 0 && (
                    <Tooltip content={'Accept Order'} placement="top" arrow animation="shift-away" theme="primary">
                      <button className="action-btn" type="button" onClick={() => handleStatusUpdate({ status: 1, code: row.row.original.code })}>
                        <Icon icon="fluent-mdl2:accept" />
                      </button>
                    </Tooltip>
                  )}
                  {(row.row.original.sellerStatus === 0 || row.row.original.sellerStatus === 1) && (
                    <Tooltip content={'Reject Order'} placement="top" arrow animation="shift-away" theme="primary">
                      <button className="action-btn" type="button" onClick={() => handleStatusUpdate({ status: 2, code: row.row.original.code })}>
                        <Icon icon="charm:cross" />
                      </button>
                    </Tooltip>
                  )}
                  {row.row.original.sellerStatus === 1 && (
                    <Tooltip content={'Dispatched Order'} placement="top" arrow animation="shift-away" theme="primary">
                      <button className="action-btn" type="button" onClick={() => handleStatusUpdate({ status: 3, code: row.row.original.code })}>
                        <Icon icon="grommet-icons:deliver" />
                      </button>
                    </Tooltip>
                  )}
                  {row.row.original.sellerStatus === 3 && (
                    <Tooltip content={'Delivered Order'} placement="top" arrow animation="shift-away" theme="primary">
                      <button className="action-btn" type="button" onClick={() => handleStatusUpdate({ status: 4, code: row.row.original.code })}>
                        <Icon icon="grommet-icons:deliver" />
                      </button>
                    </Tooltip>
                  )}
                </div>
              </>
            );
          },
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
            <span className="font-semibold text-lg">Order # {cart?.id} </span>
            <button className="btn btn-primary p-2" type="button" onClick={() => navigate(-1)}>
              <Icon icon={'uil:arrow-left'} width={24} />
            </button>
          </div>
          <div className="grid grid-cols-12 gap-4">
            <Card bodyClass="p-4 lg:p-6" title={'Customer Info'} className="col-span-12 md:col-span-8">
              <div className="flex flex-col gap-1 text-xs xs:text-sm">
                <div className="border-b flex justify-between py-1 lg:py-2">
                  <span className="font-medium lg:font-semibold">Name</span>
                  <span className="lg:font-medium">{`${cart?.firstName} ${cart?.lastName}`}</span>
                </div>
                <div className="border-b flex justify-between py-1 lg:py-2">
                  <span className="font-medium lg:font-semibold">Email</span>
                  <span className="lg:font-medium">{cart?.email}</span>
                </div>
                <div className="border-b flex justify-between py-1 lg:py-2">
                  <span className="font-medium lg:font-semibold">Phone</span>
                  <span className="lg:font-medium">{cart?.phone}</span>
                </div>
              </div>
            </Card>
            <Card bodyClass="p-4 lg:p-6" title={'Delivery'} className="col-span-12 md:col-span-4">
              <div className="flex flex-col gap-1 text-xs xs:text-sm">
                <div className="border-b flex justify-between py-1 lg:py-2">
                  <span className="font-medium lg:font-semibold">Country</span>
                  <span className="lg:font-medium">{cart?.country}</span>
                </div>
                <div className="border-b flex justify-between py-1 lg:py-2">
                  <span className="font-medium lg:font-semibold">State</span>
                  <span className="lg:font-medium">{cart?.state}</span>
                </div>
                <div className="border-b flex justify-between py-1 lg:py-2">
                  <span className="font-medium lg:font-semibold">City</span>
                  <span className="lg:font-medium">{cart?.city}</span>
                </div>
                <div className="flex flex-col justify-between">
                  <span className="font-medium lg:font-semibold">Address</span>
                  <span className="lg:font-medium">{cart?.address}</span>
                </div>
              </div>
            </Card>
            <Card bodyClass="p-4 lg:p-6" title={'Order Info'} className="col-span-12 md:col-span-8">
              <div className="flex flex-col gap-1 text-xs xs:text-sm">
                <div className="border-b flex justify-between py-1 lg:py-2">
                  <span className="font-medium lg:font-semibold">Order ID</span>
                  <span className="lg:font-medium">#{cart?.orderId}</span>
                </div>
                <div className="border-b flex justify-between py-1 lg:py-2">
                  <span className="font-medium lg:font-semibold">Status</span>
                  <span className="lg:font-medium">{cart?.status === 0 ? 'Pending' : cart?.status === 1 ? 'Processing' : 'Completed'}</span>
                </div>
                <div className="border-b flex justify-between py-1 lg:py-2">
                  <span className="font-medium lg:font-semibold">Date & Time</span>
                  <span className="lg:font-medium">{moment(cart?.time).format('DD/MM/YYYY hh:mm A')}</span>
                </div>
              </div>
            </Card>
            <Card bodyClass="p-4 lg:p-6" title={'Payment'} className="col-span-12 md:col-span-4">
              <div className="flex flex-col gap-1 text-xs xs:text-sm">
                <div className="border-b flex justify-between py-1 lg:py-2">
                  <span className="font-medium lg:font-semibold">Total</span>
                  <span className="lg:font-medium">{priceFormater(cart?.total)}</span>
                </div>
                <div className="border-b flex justify-between py-1 lg:py-2">
                  <span className="font-medium lg:font-semibold">Shipment</span>
                  <span className="lg:font-medium">{priceFormater(cart?.shipment)}</span>
                </div>
                <div className="border-b flex justify-between py-1 lg:py-2">
                  <span className="font-medium lg:font-semibold">Sub Total</span>
                  <span className="lg:font-medium">{priceFormater(cart?.total + cart?.shipment)}</span>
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
