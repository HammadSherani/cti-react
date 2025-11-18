/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useMemo, useState } from 'react';
import Card from '@/components/ui/Card';
import Icon from '@/components/ui/Icon';

import { deleteProduct, getSellerProducts, updateProductStatus } from '../../../constant/apiRoutes';
import { ProductColumn } from '../../../constant/columns';
import Tooltip from '../../../components/ui/Tooltip';

import { useTable, useRowSelect, useSortBy, useGlobalFilter, usePagination } from 'react-table';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axios from 'axios';
import DashboardLoader from '../../../components/DashboardLoader';
import { handleError } from '@/utils/function';
import Warning from '../../../components/ui/Warning';
import SweetAlert from 'sweetalert2';
import { confirmOptions } from '../../../constant/contants';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';
import Modal from '../../../components/ui/Modal';

const Products = () => {
  const alertOptions = new AlertOptions();
  const { token } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const columns = useMemo(() => ProductColumn, []);
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [reasonModal, setReasonModal] = useState(false);
  const [rejectedReason, setRejectedReason] = useState('');

  const getData = async () => {
    try {
      setIsLoading(true);
      const { data } = await axios.get(getSellerProducts, {
        headers: { Authorization: token },
      });
      if (data.error === false) {
        setData(data.product);
      }
    } catch (error) {
      handleError(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = (slug) => {
    try {
      SweetAlert.fire(confirmOptions).then(async (response) => {
        if (response.isConfirmed) {
          setData((prev) => prev.map((item) => (item.slug.toString() === slug.toString() ? { ...item, status: item.status === 0 ? 1 : 0 } : item)));
          const { data: res } = await axios.post(updateProductStatus, { slug }, { headers: { Authorization: token } });
          if (res.error === false) {
            Swal.fire(alertOptions.success(res.message));
          } else if (res.error === true && res.expired === true) {
            setData((prev) => prev.map((item) => ({ ...item, status: 1 })));
            Swal.fire(alertOptions.error(res.message));
          } else {
            Swal.fire(alertOptions.error(res.message));
            setData((prev) => prev.map((item) => (item.slug.toString() === slug.toString() ? { ...item, status: item.status === 0 ? 1 : 0 } : item)));
          }
        }
      });
    } catch (error) {
      handleError(error);
    }
  };

  const handleDelete = (slug) => {
    try {
      SweetAlert.fire(confirmOptions).then(async (response) => {
        if (response.isConfirmed) {
          setData((prev) => prev.filter((item) => item.slug.toString() !== slug.toString()));
          const { data } = await axios.post(deleteProduct, { slug }, { headers: { Authorization: token } });
          if (data.error === false) {
            Swal.fire(alertOptions.success(data.message));
          }
        }
      });
    } catch (error) {
      handleError(error);
    }
  };

  useEffect(() => {
    getData();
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
                  <Tooltip content={row.cell.row.original.status === 0 ? 'Private' : 'Public'} placement="top" arrow animation="shift-away" theme="primary">
                    <button className="action-btn" type="button" onClick={() => handleStatusChange(row.cell.row.original.slug)}>
                      <Icon icon="solar:lock-line-duotone" />
                    </button>
                  </Tooltip>
                  <Tooltip content={'Edit'} placement="top" arrow animation="shift-away" theme="primary">
                    <button className="action-btn" type="button" onClick={() => navigate(`${row.cell.row.original.slug}/edit`)}>
                      <Icon icon="mingcute:edit-line" />
                    </button>
                  </Tooltip>

                  {row.cell.row.original.files ? (
                    <Tooltip content={'Files'} placement="top" arrow animation="shift-away" theme="primary">
                      <button className="action-btn" type="button" onClick={() => navigate(`${row.cell.row.original.slug}/files`)}>
                        <Icon icon="solar:gallery-broken" />
                      </button>
                    </Tooltip>
                  ) : (
                    <Warning text="Please Add The Images!">
                      <Tooltip content={'Files'} placement="top" arrow animation="shift-away" theme="primary">
                        <button className="action-btn" type="button" onClick={() => navigate(`${row.cell.row.original.slug}/files`)}>
                          <Icon icon="solar:gallery-broken" />
                        </button>
                      </Tooltip>
                    </Warning>
                  )}
                  <Tooltip content={'Inventory'} placement="top" arrow animation="shift-away" theme="primary">
                    <button className="action-btn" type="button" onClick={() => navigate(`${row.cell.row.original.slug}/inventory`)}>
                      <Icon icon="material-symbols-light:inventory-2-outline-rounded" />
                    </button>
                  </Tooltip>
                  <Tooltip content={'Delete'} placement="top" arrow animation="shift-away" theme="primary">
                    <button className="action-btn" type="button" onClick={() => handleDelete(row.cell.row.original.slug)}>
                      <Icon icon="heroicons-outline:trash" />
                    </button>
                  </Tooltip>
                  {row.cell.row.original.reason && (
                    <Tooltip content={'Show Reason'} placement="top" arrow animation="shift-away" theme="primary">
                      <button
                        className="action-btn"
                        type="button"
                        onClick={() => {
                          setReasonModal(true);
                          setRejectedReason(row.cell.row.original.reason);
                        }}
                      >
                        <Icon icon="fa:ban" />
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
        <Card noborder>
          <div className="flex justify-between items-center mb-6">
            <h4 className="card-title">Products</h4>
            <div>
              <button className="btn btn-primary" type="button" onClick={() => navigate('add')}>
                Add Product
              </button>
            </div>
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
      <Modal activeModal={reasonModal} onClose={() => setReasonModal(false)} centered={true}>
        <p>{rejectedReason}</p>
      </Modal>
    </>
  );
};

export default Products;
