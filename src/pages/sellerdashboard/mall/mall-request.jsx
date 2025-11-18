import { useForm } from 'react-hook-form';
import Card from '../../../components/ui/Card';
import Textarea from '../../../components/ui/Textarea';
import axios from 'axios';
import { getMallRequest, insertMallRequest } from '../../../constant/apiRoutes';
import { useSelector } from 'react-redux';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useEffect, useMemo, useState } from 'react';
import Swal from 'sweetalert2';
import AlertOptions from '../../../utils/AlertOptions';
import { useGlobalFilter, usePagination, useRowSelect, useSortBy, useTable } from 'react-table';
import { requestColumn } from '../../../constant/columns';
import { handleError } from '../../../utils/function';

function MallRequest() {
  const { token } = useSelector((state) => state.auth);
  const [data, setData] = useState([]);
  const columns = useMemo(() => requestColumn, []);
  const alertOptions = new AlertOptions();

  useEffect(() => {
    const controller = new AbortController();
    const getRequests = async () => {
      try {
        const { data } = await axios.get(getMallRequest, { headers: { Authorization: token }, signal: controller.signal });
        if (data.error === false) {
          setData(data.mallrequest);
        }
      } catch (error) {
        handleError(error);
      }
    };
    getRequests();
    return () => controller.abort();
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(yup.object({ description: yup.string().required('Description is Required') })) });

  const onSubmit = async (data) => {
    const controller = new AbortController();
    try {
      const { data: res } = await axios.post(insertMallRequest, { ...data }, { headers: { Authorization: token }, signal: controller.signal });
      if (res.error === false) {
        Swal.fire(alertOptions.success(res.message));
      } else {
        Swal.fire(alertOptions.warn(res.message));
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
  );
  const { getTableProps, getTableBodyProps, headerGroups, page, prepareRow } = tableInstance;

  return (
    <Card noborder>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <Textarea
          register={register}
          error={errors.description}
          name={'description'}
          label={'Submit A Request'}
          placeholder={'Describe your request to become a Outlet Owner'}
          row={8}
        />
        <span className="flex w-full justify-end">
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            Submit
          </button>
        </span>
      </form>
      <div className="overflow-x-auto -mx-6 mt-10">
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
      </div>{' '}
    </Card>
  );
}

export default MallRequest;
