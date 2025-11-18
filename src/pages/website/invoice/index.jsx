import Logo from '../../../assets/images/logo/logo-light.png';
import { useEffect, useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { useParams } from 'react-router-dom';
import { handleError, priceFormater } from '../../../utils/function';
import axios from 'axios';
import { getOrderInvoice } from '../../../constant/apiRoutes';
import { useSelector } from 'react-redux';
import moment from 'moment';
import Loading from '../../../components/Loading';
import AlertOptions from '../../../utils/AlertOptions';
import Swal from 'sweetalert2';

const Invoice = () => {
  const { code } = useParams();
  const { token } = useSelector((state) => state.auth);
  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const alertOptions = new AlertOptions();

  useEffect(() => {
    const controller = new AbortController();
    const getData = async () => {
      try {
        setIsLoading(true);
        const { data } = await axios.get(`${getOrderInvoice}/${code}`, { headers: { Authorization: token }, signal: controller.signal });
        if (data.error === false) {
          setData(data.data || {});
        } else {
          Swal.fire(alertOptions.error(data.message));
        }
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoading(false);
      }
    };
    getData();
    return () => controller.abort();
  }, [code, token]);

  const invoiceContainerRef = useRef(null);

  const generatePDF = () => {
    const invoiceContainer = invoiceContainerRef.current;

    html2canvas(invoiceContainer).then((canvas) => {
      let fileWidth = 211;
      let fileHeight = 150;
      const FILEURL = canvas.toDataURL('image/png');
      let PDF = new jsPDF('p', 'mm', [215, 215]);
      let position = 0;
      PDF.addImage(FILEURL, 'PNG', 0, position, fileWidth, fileHeight);
      PDF.save(`invoice-${code}.pdf`);
    });
  };

  return (
    <>
      {isLoading ? (
        <Loading />
      ) : (
        <div className="container ">
          <div className="my-12 flex justify-center">
            <div className="bg-white p-8 w-full lg:w-[80%] xl:w-[60%] rounded-md space-y-4" ref={invoiceContainerRef} id="invoice-container">
              <div className="flex justify-between items-center border-b border-black-400 pb-2">
                <img src={Logo} alt="" className="w-40 object-contain" />
                <span className="font-semibold">Order # {code}</span>
              </div>
              <div className="flex justify-between md:px-4">
                <div className="flex flex-col gap-2">
                  <h6 className="text-base font-bold">Customer Detail</h6>
                  <span className="text-sm font-medium">
                    Name:  {`${data?.order?.firstName} ${data?.order?.lastName}`}
                  </span>
                  <span className="text-sm font-medium">
                    Email:  {data?.order?.email}
                  </span>
                  <span className="text-sm font-medium">
                    Phone:  {data?.order?.phone}
                  </span>
                </div>
                <div className="flex flex-col gap-2 text-right">
                  <h6 className="text-base font-bold">Order Detail</h6>
                  <span className="text-sm font-medium">
                    Order #:  {code}
                  </span>
                  <span className="text-sm font-medium">
                    Date:  {moment(data?.order?.time).format('DD/MM/YYYY')}
                  </span>
                  <span className="text-sm font-medium">
                    Time:  {moment(data?.order?.time).format('hh:mm A')}{' '}
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-2 md:px-4">
                <h6 className="text-base font-bold">Shipping Detail</h6>
                <span className="text-sm font-medium">
                  Country: {data?.order?.country}
                </span>
                <span className="text-sm font-medium">
                  State: {data?.order?.state}
                </span>
                <span className="text-sm font-medium">
                  City: {data?.order?.city}
                </span>
                <span className="text-sm font-medium">
                  Shipping Address: {data?.order?.address}
                </span>
              </div>
              <div className="relative overflow-x-auto col-span-12 lg:col-span-9 lg:mb-0 mb-10">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 border">
                  <thead className="text-xs text-white uppercase bg-main dark:bg-gray-700 dark:text-gray-400">
                    <tr className="">
                      <th scope="col" className="px-6 py-3">
                        {data?.order?.contentType === 1 ? 'Product Name' : 'Item Name'}
                      </th>
                      <th scope="col" className="px-6 py-3">
                        Size
                      </th>
                      <th scope="col" className="px-6 py-3">
                        {data?.order?.contentType === 1 ? 'Color' : 'Flavour'}
                      </th>
                      <th scope="col" className="px-6 py-3">
                        Price
                      </th>
                      <th scope="col" className="px-6 py-3">
                        Quantity
                      </th>
                      <th scope="col" className="px-6 py-3">
                        Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {data?.cart?.map((item) => (
                      <tr className=" border-b  dark:border-gray-700" key={item?.code}>
                        <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap border-r">
                          {item?.name}
                        </th>
                        <td className="px-6 py-4 border-r">{item?.size || '---'}</td>
                        <td className="px-6 py-4 border-r">{data?.order?.contentType === 1 ? item?.color || '---' : item?.flavour || '---'}</td>
                        {item?.discount > 0 ? (
                          <td className="px-6 py-4 border-r">
                            <del className="text-xs mr-1 text-red-400">{priceFormater(item?.originalPrice)}</del>
                            {priceFormater(item?.discountedPrice)}
                          </td>
                        ) : (
                          <td className="px-6 py-4 border-r">{priceFormater(item?.price)}</td>
                        )}
                        <td className="px-6 py-4 border-r">{item?.quantity}</td>
                        <td className="px-6 py-4">{priceFormater(item?.price * item?.quantity)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className='md:px-4'>
                <div className="space-y-3">
                  <div className="border-b flex justify-between pb-1">
                    <span className="text-sm font-semibold">Total</span>
                    <span className="text-sm font-semibold">{priceFormater(data?.order?.total)}</span>
                  </div>
                  <div className="border-b flex justify-between pb-1">
                    <span className="text-sm font-semibold">Shipment</span>
                    <span className="text-sm font-semibold">{priceFormater(data?.order?.shipment)}</span>
                  </div>
                  <div className="border-b flex justify-between pb-1">
                    <span className="text-sm font-semibold">Sub Total</span>
                    <span className="text-sm font-semibold">{priceFormater(data?.order?.total + data?.order?.shipment)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-center mb-4">
            <button type="button" className="btn btn-primary" onClick={generatePDF}>
              Generate PDF
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Invoice;
