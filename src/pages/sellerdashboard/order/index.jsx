import { useEffect, useMemo, useState } from 'react';
import Card from '@/components/ui/Card';
import Icon from '@/components/ui/Icon';
import { useTable, useRowSelect, useSortBy, useGlobalFilter, usePagination } from 'react-table';
import { useNavigate } from 'react-router-dom';
import { handleError } from '../../../utils/function';
import axios from 'axios';
import { getSellerOrders } from '../../../constant/apiRoutes';
import { useSelector } from 'react-redux';
import DashboardLoader from '../../../components/DashboardLoader';
import Tooltip from '../../../components/ui/Tooltip';
import NoData from '@/assets/images/vectors/download.png';

const COLUMNS = [
  {
    Header: 'OrderId',
    accessor: 'orderId',
    Cell: (row) => {
      return <span>#{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'Name',
    accessor: 'userName',
    Cell: (row) => {
      return <span>{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'Email',
    accessor: 'userEmail',
    Cell: (row) => {
      return <span className="normal-case">{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'Phone',
    accessor: 'userPhone',
    Cell: (row) => {
      return <span>{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'date',
    accessor: 'time',
    Cell: (row) => {
      return <span>{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'Items',
    accessor: 'totalItems',
    Cell: (row) => {
      return (
        <span className="block w-full">
          <span className="inline-block px-3 min-w-[90px] text-start mx-auto">{row?.cell?.value}</span>
          {/* <span
            className={` inline-block px-3 min-w-[90px] text-center mx-auto py-1 rounded-[999px] bg-opacity-25 ${row?.cell?.value === 1 ? 'text-success-500 bg-success-400' : ''} 
            ${row?.cell?.value === 0 ? 'text-warning-500 bg-warning-500' : ''}
            ${row?.cell?.value === 2 ? 'text-danger-500 bg-danger-500' : ''}
            
             `}
          >
            {row?.cell?.value === 0 ? 'Pending' : row?.cell?.value === 1 ? 'Paid' : 'Canceled'}
          </span> */}
        </span>
      );
    },
  },

  // {
  //   Header: 'action',
  //   accessor: 'action',
  //   Cell: (row) => {
  //     return (
  //       <>
  //         <div className="flex space-x-2">
  //           <Tooltip content={row.cell.row.original.status === 0 ? 'Private' : 'Public'} placement="top" arrow animation="shift-away" theme="primary">
  //             <button className="action-btn" type="button">
  //               <Icon icon="solar:lock-line-duotone" />
  //             </button>
  //           </Tooltip>
  //           <Tooltip content={'Edit'} placement="top" arrow animation="shift-away" theme="primary">
  //             <button className="action-btn" type="button">
  //               <Icon icon="mingcute:edit-line" />
  //             </button>
  //           </Tooltip>
  //           <Tooltip content={'Delete'} placement="top" arrow animation="shift-away" theme="primary">
  //             <button className="action-btn" type="button">
  //               <Icon icon="heroicons-outline:trash" />
  //             </button>
  //           </Tooltip>
  //         </div>
  //       </>
  //     );
  //   },
  // },
];

// const actions = [
//   {
//     name: 'view',
//     icon: 'heroicons-outline:eye',
//   },
//   {
//     name: 'edit',
//     icon: 'heroicons:pencil-square',
//   },
//   {
//     name: 'delete',
//     icon: 'heroicons-outline:trash',
//   },
// ];

const Orders = () => {
  const columns = useMemo(() => COLUMNS, []);
  // const data = useMemo(() => OrderAdvancedTable, []);
  const { token } = useSelector((state) => state.auth);
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const controller = new AbortController();
    const getData = async () => {
      try {
        setIsLoading(true);
        const { data } = await axios.get(getSellerOrders, { headers: { Authorization: token }, signal: controller.signal });
        if (data.error === false) {
          setData(data?.data?.order || []);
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
                  <Tooltip content={'Info'} placement="top" arrow animation="shift-away" theme="primary">
                    <button className="action-btn" type="button" onClick={() => navigate(`${row.row.original.orderId}/info`)}>
                      <Icon icon="icon-park-twotone:view-grid-detail" />
                    </button>
                  </Tooltip>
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
        <Card noborder>
          <div className="md:flex justify-between items-center mb-6">
            <h4 className="card-title">Orders</h4>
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
                {data.length === 0 && (
                  <div className="flex justify-center">
                    <img src={NoData} alt="" />
                  </div>
                )}{' '}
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
    </>
  );
};

export default Orders;
