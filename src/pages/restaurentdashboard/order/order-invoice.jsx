import Logo from "../../../assets/images/logo/logo.svg";
import { useEffect, useRef, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { useParams } from "react-router-dom";
import { handleError, priceFormater } from "../../../utils/function";
import axios from "axios";
import {  getResellerOrderInvoice } from "../../../constant/apiRoutes";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import moment from "moment";
import Loading from "../../../components/Loading";

const Invoice = () => {
  const { code } = useParams();
  const { token } = useSelector((state) => state.auth);
  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const controller = new AbortController();
    const getData = async () => {
      try {
        setIsLoading(true);
        const { data } = await axios.get(`${getResellerOrderInvoice}/${code}`, { headers: { Authorization: token }, signal: controller.signal });
        if (data.error === false) {
          setData(data.data || {});
        } else {
          toast.error(data.message);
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
      const FILEURL = canvas.toDataURL("image/png");
      let PDF = new jsPDF("p", "mm", [215, 215]);
      let position = 0;
      PDF.addImage(FILEURL, "PNG", 0, position, fileWidth, fileHeight);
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
            <div className="bg-white p-8 w-full lg:w-[80%] rounded-md space-y-4" ref={invoiceContainerRef} id="invoice-container">
              <div className="flex justify-between items-center border-b border-black-400 pb-2">
                <img src={Logo} alt="" className="w-40" />
                <span className="font-bold">Order #{data?.order?.id}</span>
              </div>
              <div className="flex justify-between">
                <div className="flex flex-col gap-1">
                  <h6 className="text-base font-bold">Customer Detail</h6>
                  <span className="text-sm font-semibold">Name: {data?.order?.name}</span>
                  <span className="text-sm font-semibold">Email: {data?.order?.email}</span>
                  <span className="text-sm font-semibold">Phone: {data?.order?.phone}</span>
                </div>
                <div className="flex flex-col gap-1 text-right">
                  <h6 className="text-base font-bold">Order Detail</h6>
                  <span className="text-sm font-semibold">Order #: {data?.order?.id}</span>
                  <span className="text-sm font-semibold">Date: {moment(data?.order?.time).format("DD/MM/YYYY")}</span>
                  <span className="text-sm font-semibold">Time: {moment(data?.order?.time).format("hh:mm A")} </span>
                </div>
              </div>
              <div className="flex flex-col gap-1 ">
                <h6 className="text-base font-bold">Shipping Detail</h6>
                <span className="text-sm font-semibold">Country: {data?.order?.country}</span>
                <span className="text-sm font-semibold">State: {data?.order?.state}</span>
                <span className="text-sm font-semibold">City: {data?.order?.city}</span>
                <span className="text-sm font-semibold">Shipping Address: {data?.order?.address}</span>
              </div>
              <div className="relative overflow-x-auto col-span-12 lg:col-span-9 lg:mb-0 mb-10">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                  <thead className="text-xs text-white uppercase bg-main dark:bg-gray-700 dark:text-gray-400">
                    <tr className="">
                      <th scope="col" className="px-6 py-3">
                        Product name
                      </th>
                      <th scope="col" className="px-6 py-3">
                        Size
                      </th>
                      <th scope="col" className="px-6 py-3">
                        Color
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
                      <tr className=" border-b  dark:border-gray-700" key={item.code}>
                        <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap ">
                          {item.name}
                        </th>
                        <td className="px-6 py-4">{item?.size || "---"}</td>
                        <td className="px-6 py-4">{item?.color || "---"}</td>
                        {item.discount > 0 ? (
                          <td className="px-6 py-4">
                            <del className="text-xs mr-1 text-red-400">{priceFormater(item.originalPrice)}</del>
                            {priceFormater(item.discountedPrice)}
                          </td>
                        ) : (
                          <td className="px-6 py-4">{priceFormater(item.originalPrice)}</td>
                        )}
                        <td className="px-6 py-4">{item?.quantity}</td>
                        <td className="px-6 py-4">{priceFormater(item.total)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div>
                <div className="space-y-1">
                  <div className="border-b flex justify-between">
                    <span className="text-sm font-semibold">Total</span>
                    <span className="text-sm font-semibold">{priceFormater(data.subTotal)}</span>
                  </div>
                  <div className="border-b flex justify-between">
                    <span className="text-sm font-semibold">Shipment</span>
                    <span className="text-sm font-semibold">{priceFormater(data.order.shipment)}</span>
                  </div>
                  <div className="border-b flex justify-between">
                    <span className="text-sm font-semibold">Sub Total</span>
                    <span className="text-sm font-semibold">{priceFormater(data.subTotal + data.order.shipment)}</span>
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
