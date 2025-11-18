import { Fragment, useCallback, useEffect, useState } from 'react';
import Card from '@/components/ui/Card';
import Icon from '@/components/ui/Icon';
import { WishlistProductColumn, WishlistItemColumn } from '../../../constant/columns';

import { useTable, useRowSelect, useSortBy, useGlobalFilter, usePagination } from 'react-table';
import Tooltip from '../../../components/ui/Tooltip';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { getUserWishlist, updateWishlist } from '../../../constant/apiRoutes';
// import NoData from "@/assets/images/vectors/download.png";
import { Tab } from '@headlessui/react';
import DashboardLoader from '../../../components/DashboardLoader';
import { handleError } from '../../../utils/function';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';

const Wishlist = () => {
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const alertOptions = new AlertOptions();
  const columns = data?.[0]?.contentType === 1 ? WishlistProductColumn : WishlistItemColumn;

  const getData = useCallback(
    async (contentType) => {
      try {
        setIsLoading(true);
        const { data } = await axios.post(getUserWishlist, { contentType }, { headers: { Authorization: token } });
        if (data.error === false) {
          const res = data.wishlist.filter((item) => typeof item.content !== 'string');
          setData(res);
        }
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoading(false);
      }
    },
    [token],
  );

  useEffect(() => {
    getData(1);
  }, [getData]);

  const handleRemove = async ({ contentType, slug }) => {
    try {
      setData((prev) => {
        if (prev.length > 1) {
          return prev.filter((item) => item?.content?.slug !== slug);
        }
        return [];
      });
      const { data } = await axios.post(updateWishlist, { contentType, slug }, { headers: { Authorization: token } });
      if (data.error === false) {
        Swal.fire(alertOptions.success(data.message));
      }
    } catch (error) {
      handleError(error);
    }
  };

  const handleTabChange = async (index) => {
    getData(index + 1);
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
              <div className="flex space-x-3">
                <Tooltip content="Remove" placement="top" arrow animation="shift-away" theme="primary">
                  <button
                    className="action-btn"
                    type="button"
                    onClick={() => handleRemove({ contentType: row.cell.row.original?.contentType, slug: row.cell.row.original?.content?.slug })}
                  >
                    <Icon icon="fe:trash" />
                  </button>
                </Tooltip>
                <Tooltip content="View" placement="top" arrow animation="shift-away" theme="primary">
                  <button
                    className="action-btn"
                    type="button"
                    onClick={() => navigate(`/${row.cell.row.original?.contentType === 1 ? 'product' : 'item'}/${row.cell.row.original?.content?.slug}`)}
                  >
                    <Icon icon="ph:eye" />
                  </button>
                </Tooltip>
              </div>
            );
          },
        },
      ]);
    },
  );
  const { getTableProps, getTableBodyProps, headerGroups, page, nextPage, previousPage, canNextPage, canPreviousPage, pageOptions, state, gotoPage, prepareRow } = tableInstance;

  const { pageIndex } = state;
  return (
    <Tab.Group onChange={handleTabChange}>
      <Tab.List className="lg:space-x-8 md:space-x-4 space-x-2 flex justify-end mb-4">
        <Tab as={Fragment}>
          {({ selected }) => (
            <button
              className={`text-[11px] xs:text-sm font-medium mb-0 capitalize dark:bg-slate-800 ring-0 foucs:ring-0 focus:outline-none px-0 transition duration-150 before:transition-all before:duration-150 relative before:absolute before:left-1/2 before:bottom-[-1px] before:h-[1.5px] before:bg-main before:-translate-x-1/2 ${selected ? 'text-main before:w-full' : 'text-slate-500 before:w-0 dark:text-slate-300'
                }`}
            >
              Products
            </button>
          )}
        </Tab>
        <Tab as={Fragment}>
          {({ selected }) => (
            <button
              className={`text-[11px] xs:text-sm font-medium mb-0 capitalize dark:bg-slate-800 ring-0 foucs:ring-0 focus:outline-none px-0 transition duration-150 before:transition-all before:duration-150 relative before:absolute before:left-1/2 before:bottom-[-1px] before:h-[1.5px] before:bg-main before:-translate-x-1/2 ${selected ? 'text-main before:w-full' : 'text-slate-500 before:w-0 dark:text-slate-300'
                }`}
            >
              Items
            </button>
          )}
        </Tab>
        {/* <Tab as={Fragment}>
          {({ selected }) => (
            <button
              className={`text-[11px] xs:text-sm font-medium mb-0 capitalize dark:bg-slate-800 ring-0 foucs:ring-0 focus:outline-none px-0 transition duration-150 before:transition-all before:duration-150 relative before:absolute before:left-1/2 before:bottom-[-1px] before:h-[1.5px] before:bg-main before:-translate-x-1/2 ${
                selected ? "text-main before:w-full" : "text-slate-500 before:w-0 dark:text-slate-300"
              }`}
            >
              Property
            </button>
          )}
        </Tab> */}
      </Tab.List>
      <Tab.Panels className="w-full">
        <Tab.Panel>
          {isLoading ? (
            <DashboardLoader />
          ) : (
            <Card title={'Product Wishlist'}>
              <div className="overflow-x-auto -mx-6">
                <div className="inline-block min-w-full align-middle">
                  <div className="overflow-hidden ">
                    <table className="min-w-full divide-y divide-slate-100 table-fixed dark:divide-slate-700" {...getTableProps}>
                      <thead className=" border-t border-slate-100 dark:border-slate-800">
                        {headerGroups.map((headerGroup, index) => (
                          <tr {...headerGroup.getHeaderGroupProps()} key={index}>
                            {headerGroup.headers.map((column, index) => (
                              <th {...column.getHeaderProps(column.getSortByToggleProps())} scope="col" className="text-xs truncate md:text-sm table-th " key={index}>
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
                    {/* {data.length === 0 && (
											<div className='flex justify-center'>
												<img className='' src={NoData} alt='' />
											</div>
										)} */}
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
                        className={` ${pageIdx === pageIndex
                          ? 'bg-[#2c2c2c] dark:bg-slate-600  dark:text-slate-200 text-white font-medium '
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
          )}
        </Tab.Panel>
        <Tab.Panel>
          {isLoading ? (
            <DashboardLoader />
          ) : (
            <Card title={'Items Wishlist'}>
              <div className="overflow-x-auto -mx-6">
                <div className="inline-block min-w-full align-middle">
                  <div className="overflow-hidden ">
                    <table className="min-w-full divide-y divide-slate-100 table-fixed dark:divide-slate-700" {...getTableProps}>
                      <thead className=" border-t border-slate-100 dark:border-slate-800">
                        {headerGroups.map((headerGroup, index) => (
                          <tr {...headerGroup.getHeaderGroupProps()} key={index}>
                            {headerGroup.headers.map((column, index) => (
                              <th {...column.getHeaderProps(column.getSortByToggleProps())} scope="col" className="text-xs truncate md:text-sm table-th " key={index}>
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
                    {/* {data.length === 0 && (
											<div className='flex justify-center'>
												<img className='' src={NoData} alt='' />
											</div>
										)} */}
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
                        className={` ${pageIdx === pageIndex
                          ? 'bg-[#2c2c2c] dark:bg-slate-600  dark:text-slate-200 text-white font-medium '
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
          )}
        </Tab.Panel>
        <Tab.Panel>
          {isLoading ? (
            <DashboardLoader />
          ) : (
            <Card title={'Property Wishlist'}>
              <div className="overflow-x-auto -mx-6">
                <div className="inline-block min-w-full align-middle">
                  <div className="overflow-hidden ">
                    <table className="min-w-full divide-y divide-slate-100 table-fixed dark:divide-slate-700" {...getTableProps}>
                      <thead className=" border-t border-slate-100 dark:border-slate-800">
                        {headerGroups.map((headerGroup, index) => (
                          <tr {...headerGroup.getHeaderGroupProps()} key={index}>
                            {headerGroup.headers.map((column, index) => (
                              <th {...column.getHeaderProps(column.getSortByToggleProps())} scope="col" className="text-xs truncate md:text-sm table-th " key={index}>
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
                    {/* {data.length === 0 && (
											<div className='flex justify-center'>
												<img className='' src={NoData} alt='' />
											</div>
										)} */}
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
                        className={` ${pageIdx === pageIndex
                          ? 'bg-[#2c2c2c] dark:bg-slate-600  dark:text-slate-200 text-white font-medium '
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
          )}
        </Tab.Panel>
      </Tab.Panels>
    </Tab.Group>
  );
};

export default Wishlist;
