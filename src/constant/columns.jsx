import moment from 'moment';
import { productThumbnailRoute } from './apiRoutes';
import NoThumbnail from '../assets/images/vectors/download.png';
import { priceFormater } from '../utils/function';
import { requestStatus } from './contants';

export const BrandColumn = [
  {
    Header: 'Logo',
    accessor: 'logo',
    Cell: (row) => {
      return (
        <div className="w-[4.5rem] h-[4.5rem]   flex justify-center items-center">
          <img src={row?.cell?.value} alt={row?.row?.original?.name} />
        </div>
      );
    },
  },
  {
    Header: 'Name',
    accessor: 'name',
    Cell: (row) => {
      return <span>{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'Category',
    accessor: 'category',
    Cell: (row) => {
      return <span>{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'Sub Category',
    accessor: 'subcategory',
    Cell: (row) => {
      return <span>{row?.cell?.value}</span>;
    },
  },

  {
    Header: 'status',
    accessor: 'status',
    Cell: (row) => {
      return (
        <span className="flex gap-2 w-full flex-wrap items-center">
          {parseInt(row.row.original?.block) === 1 ? (
            <span className="inline-block px-3 min-w-[80px] text-center  py-1 rounded-[999px] bg-opacity-25 text-danger-500 bg-danger-500">blocked</span>
          ) : (
            <>
              <span
                className={` inline-block px-3 min-w-[80px] text-center  py-1 rounded-[999px] bg-opacity-25 ${row?.cell?.value === 0 ? 'text-success-500 bg-success-400' : ''} 
              ${row?.cell?.value === 1 ? 'text-danger-500 bg-danger-500' : ''}
              
               `}
              >
                {row?.cell?.value === 0 ? 'Public' : 'Private'}
              </span>

              <span
                className={` inline-block px-3 min-w-[80px] text-center  py-1 rounded-[999px] bg-opacity-25 ${row?.row?.original.approval === 1 ? 'text-success-500 bg-success-400' : ''
                  } 
                ${row?.row?.original.approval === 2 ? 'text-danger-500 bg-danger-500' : ''}
                ${row?.row?.original.approval === 0 ? 'text-orange-500 bg-orange-300' : ''}
              
               `}
              >
                {row?.row?.original.approval === 0 ? 'Pending' : row?.row?.original.approval === 1 ? 'Approved' : 'Rejected'}
              </span>
            </>
          )}
        </span>
      );
    },
  },
];
export const ProductColumn = [
  {
    Header: 'Name',
    accessor: 'name',
    Cell: (row) => {
      return (
        <div className="flex items-center gap-4">
          <span className="flex-none">
            <img className="w-12 h-12 rounded-full" src={row.row.original.card ? row.row.original.card : NoThumbnail} alt={row?.cell?.value} />
          </span>{' '}
          {row?.cell?.value}
        </div>
      );
    },
  },
  {
    Header: 'Category',
    accessor: 'category',
    Cell: (row) => {
      return <span>{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'SubCategory',
    accessor: 'subcategory',
    Cell: (row) => {
      return <span>{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'Views',
    accessor: 'views',
    Cell: (row) => {
      return <span>{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'Date',
    accessor: 'time',
    Cell: (row) => {
      return <span>{moment(row?.cell?.value).format('DD/MM/YYYY')}</span>;
    },
  },

  {
    Header: 'status',
    accessor: 'status',
    Cell: (row) => {
      return (
        <span className="flex gap-2 w-full flex-wrap">
          {parseInt(row.row.original?.block) === 1 ? (
            <span className="inline-block px-3 min-w-[80px] text-center  py-1 rounded-[999px] bg-opacity-25 text-danger-500 bg-danger-500">blocked</span>
          ) : (
            <>
              <span
                className={` inline-block px-3 min-w-[80px] text-center  py-1 rounded-[999px] bg-opacity-25 ${row?.cell?.value === 0 ? 'text-success-500 bg-success-400' : ''} 
              ${row?.cell?.value === 1 ? 'text-danger-500 bg-danger-500' : ''}
              
               `}
              >
                {row?.cell?.value === 0 ? 'Public' : 'Private'}
              </span>

              <span
                className={` inline-block px-3 min-w-[80px] text-center  py-1 rounded-[999px] bg-opacity-25 ${row?.row?.original.approval === 1 ? 'text-success-500 bg-success-400' : ''
                  } 
                ${row?.row?.original.approval === 2 ? 'text-danger-500 bg-danger-500' : ''}
                ${row?.row?.original.approval === 0 ? 'text-orange-500 bg-orange-300' : ''}
              
               `}
              >
                {row?.row?.original.approval === 0 ? 'Pending' : row?.row?.original.approval === 1 ? 'Approved' : 'Rejected'}
              </span>
            </>
          )}
        </span>
      );
    },
  },
];
export const ItemColumn = [
  {
    Header: 'Name',
    accessor: 'name',
    Cell: (row) => {
      return (
        <div className="flex items-center gap-4">
          <span className="flex-none">
            <img className="w-12 h-12 rounded-full" src={row.row.original.card ? row.row.original.card : NoThumbnail} alt={row?.cell?.value} />
          </span>{' '}
          {row?.cell?.value}
        </div>
      );
    },
  },
  {
    Header: 'Type',
    accessor: 'type',
    Cell: (row) => {
      return <span>{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'SubType',
    accessor: 'subtype',
    Cell: (row) => {
      return <span>{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'Views',
    accessor: 'views',
    Cell: (row) => {
      return <span>{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'Date',
    accessor: 'time',
    Cell: (row) => {
      return <span>{moment(row?.cell?.value).format('DD/MM/YYYY')}</span>;
    },
  },

  {
    Header: 'status',
    accessor: 'status',
    Cell: (row) => {
      return (
        <span className="flex gap-2 w-full flex-wrap">
          {parseInt(row.row.original?.block) === 1 ? (
            <span className="inline-block px-3 min-w-[80px] text-center  py-1 rounded-[999px] bg-opacity-25 text-danger-500 bg-danger-500">blocked</span>
          ) : (
            <>
              <span
                className={` inline-block px-3 min-w-[80px] text-center  py-1 rounded-[999px] bg-opacity-25 ${row?.cell?.value === 0 ? 'text-success-500 bg-success-400' : ''} 
              ${row?.cell?.value === 1 ? 'text-danger-500 bg-danger-500' : ''}
              
               `}
              >
                {row?.cell?.value === 0 ? 'Public' : 'Private'}
              </span>

              <span
                className={` inline-block px-3 min-w-[80px] text-center  py-1 rounded-[999px] bg-opacity-25 ${row?.row?.original.approval === 1 ? 'text-success-500 bg-success-400' : ''
                  } 
                ${row?.row?.original.approval === 2 ? 'text-danger-500 bg-danger-500' : ''}
                ${row?.row?.original.approval === 0 ? 'text-orange-500 bg-orange-300' : ''}
              
               `}
              >
                {row?.row?.original.approval === 0 ? 'Pending' : row?.row?.original.approval === 1 ? 'Approved' : 'Rejected'}
              </span>
            </>
          )}
        </span>
      );
    },
  },
];
export const MallProductColumn = [
  {
    Header: 'Name',
    accessor: 'name',
    Cell: (row) => {
      return (
        <div className="flex items-center gap-4">
          <span className="flex-none">
            <img className="w-12 h-12 rounded-full" src={row.row.original.card ? row.row.original.card : NoThumbnail} alt={row?.cell?.value} />
          </span>{' '}
          {row?.cell?.value}
        </div>
      );
    },
  },
  {
    Header: 'Category',
    accessor: 'category',
    Cell: (row) => {
      return <span>{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'SubCategory',
    accessor: 'subcategory',
    Cell: (row) => {
      return <span>{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'Views',
    accessor: 'views',
    Cell: (row) => {
      return <span>{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'Date',
    accessor: 'time',
    Cell: (row) => {
      return <span>{moment(row?.cell?.value).format('DD/MM/YYYY')}</span>;
    },
  },

  {
    Header: 'status',
    accessor: 'mallId',
    Cell: (row) => {
      return (
        <span className="flex gap-2 w-full flex-wrap">
          {parseInt(row.row.original?.block) === 1 ? (
            <span className="inline-block px-3 min-w-[80px] text-center  py-1 rounded-[999px] bg-opacity-25 text-danger-500 bg-danger-500">blocked</span>
          ) : (
            <>
              <span
                className={` inline-block px-3 min-w-[80px] text-center  py-1 rounded-[999px] bg-opacity-25 ${row?.cell?.value === 0 ? 'text-danger-500 bg-danger-500' : 'text-success-500 bg-success-400'} 
              ${row?.cell?.value === 1 ? 'text-danger-500 bg-danger-500' : ''}
              
               `}
              >
                {row?.cell?.value === 0 ? 'Not In Mall' : 'In Mall'}
              </span>

              <span
                className={` inline-block px-3 min-w-[80px] text-center  py-1 rounded-[999px] bg-opacity-25 ${row?.row?.original.approval === 1 ? 'text-success-500 bg-success-400' : ''
                  } 
                ${row?.row?.original.approval === 2 ? 'text-danger-500 bg-danger-500' : ''}
                ${row?.row?.original.approval === 0 ? 'text-orange-500 bg-orange-300' : ''}
              
               `}
              >
                {row?.row?.original.approval === 0 ? 'Pending' : row?.row?.original.approval === 1 ? 'Approved' : 'Rejected'}
              </span>
            </>
          )}
        </span>
      );
    },
  },
];
const handleError = (e) => {
  e.target.src = NoThumbnail;
};

export const WishlistProductColumn = [
  {
    Header: 'info',
    accessor: 'content.name',
    Cell: (row) => {
      return (
        <div className="flex items-center gap-4">
          <span>
            <img className="w-12 h-12 rounded-full" src={`${row.row.original.content.card}`} onError={handleError} />
          </span>
          {row?.cell?.value.slice(0, 30)}
          {row?.cell?.value.length > 30 && '...'}
        </div>
      );
    },
  },
  {
    Header: 'Category',
    accessor: 'content.category',
    Cell: (row) => {
      return <span className="block w-full">{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'Sub Category',
    accessor: 'content.subcategory',
    Cell: (row) => {
      return <span className="block w-full">{row?.cell?.value}</span>;
    },
  },
];

export const WishlistItemColumn = [
  {
    Header: 'info',
    accessor: 'content.name',
    Cell: (row) => {
      return (
        <div className="flex items-center gap-4">
          <span>
            <img className="w-12 h-12 rounded-full" src={`${row.row.original.content?.card}`} onError={handleError} />
          </span>
          {row?.cell?.value.slice(0, 30)}
          {row?.cell?.value.length > 30 && '...'}
        </div>
      );
    },
  },
  {
    Header: 'Type',
    accessor: 'content.type',
    Cell: (row) => {
      return <span className="block w-full">{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'Sub Type',
    accessor: 'content.subtype',
    Cell: (row) => {
      return <span className="block w-full">{row?.cell?.value}</span>;
    },
  },
];

export const UserProductColumn = [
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
          <span className="flex-none">
            <img
              className="w-12 h-12 rounded-full"
              src={row.row.original.thumbnail ? `${productThumbnailRoute}/${row.row.original.thumbnail}` : NoThumbnail}
              alt={row?.cell?.value}
            />
          </span>{' '}
          {row?.cell?.value}
        </div>
      );
    },
  },
  {
    Header: 'Reseller',
    accessor: 'reseller_name',
    Cell: (row) => {
      return <span>{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'Category',
    accessor: 'category',
    Cell: (row) => {
      return <span>{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'SubCategory',
    accessor: 'subcategory',
    Cell: (row) => {
      return <span>{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'Views',
    accessor: 'views',
    Cell: (row) => {
      return <span>{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'Date',
    accessor: 'time',
    Cell: (row) => {
      return <span>{moment(row?.cell?.value).format('DD/MM/YYYY')}</span>;
    },
  },

  {
    Header: 'status',
    accessor: 'status',
    Cell: (row) => {
      return (
        <span className="flex gap-2 w-full flex-wrap">
          {parseInt(row.row.original?.block) === 1 ? (
            <span className="inline-block px-3 min-w-[80px] text-center  py-1 rounded-[999px] bg-opacity-25 text-danger-500 bg-danger-500">blocked</span>
          ) : (
            <>
              <span
                className={` inline-block px-3 min-w-[80px] text-center  py-1 rounded-[999px] bg-opacity-25 ${row?.cell?.value === 0 ? 'text-success-500 bg-success-400' : ''} 
              ${row?.cell?.value === 1 ? 'text-danger-500 bg-danger-500' : ''}
              
               `}
              >
                {row?.cell?.value === 0 ? 'Public' : 'Private'}
              </span>

              <span
                className={` inline-block px-3 min-w-[80px] text-center  py-1 rounded-[999px] bg-opacity-25 ${row?.row?.original.approval === 1 ? 'text-success-500 bg-success-400' : ''
                  } 
                ${row?.row?.original.approval === 2 ? 'text-danger-500 bg-danger-500' : ''}
                ${row?.row?.original.approval === 0 ? 'text-orange-500 bg-orange-300' : ''}
              
               `}
              >
                {row?.row?.original.approval === 0 ? 'Pending' : row?.row?.original.approval === 1 ? 'Approved' : 'Rejected'}
              </span>
            </>
          )}
        </span>
      );
    },
  },
];

export const SupportColumn = [
  {
    Header: 'Id',
    accessor: 'id',
    Cell: (row) => {
      return <span>#{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'Subject',
    accessor: 'subject',
    Cell: (row) => {
      return <span>{row?.cell?.value.length > 50 ? `${row?.cell?.value.slice(0, 50)}...` : row?.cell?.value}</span>;
    },
  },
  {
    Header: 'Message',
    accessor: 'message',
    Cell: (row) => {
      return <span>{row?.cell?.value.length > 50 ? `${row?.cell?.value.slice(0, 50)}...` : row?.cell?.value}</span>;
    },
  },
  {
    Header: 'Date',
    accessor: 'time',
    Cell: (row) => {
      return <span>{moment(row?.cell?.value).format('DD/MM/YYYY')}</span>;
    },
  },
];

export const orderColumn = [
  {
    Header: 'Id',
    accessor: 'orderId',
    Cell: (row) => {
      return <span>#{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'Name',
    accessor: 'firstName',
    Cell: (row) => {
      return <span>{`${row?.cell?.value} ${row?.row?.original?.lastName}`}</span>;
    },
  },
  {
    Header: 'Email',
    accessor: 'email',
    Cell: (row) => {
      return <span className="normal-case">{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'Phone',
    accessor: 'phone',
    Cell: (row) => {
      return <span>{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'date',
    accessor: 'time',
    Cell: (row) => {
      return <span>{moment(row?.cell?.value).format('DD/MM/YYYY')}</span>;
    },
  },
  {
    Header: 'Items',
    accessor: 'totalItems',
    Cell: (row) => {
      return (
        <span className="block w-full">
          <span className="text-center mx-auto py-1">{row?.cell?.value}</span>
          {/* <span
            className={` inline-block px-3 min-w-[90px] text-center mx-auto py-1 rounded-[999px] bg-opacity-25 ${row?.cell?.value === 2 ? 'text-success-500 bg-success-400' : ''} 
            ${row?.cell?.value === 0 ? 'text-warning-500 bg-warning-500' : ''}
            ${row?.cell?.value === 1 ? 'text-main bg-main' : ''}
            
             `}
          >
            {row?.cell?.value === 0 ? 'Pending' : row?.cell?.value === 1 ? 'Processing' : 'Completed'}
          </span> */}
        </span>
      );
    },
  },
];

export const orderItemColumn = [
  {
    Header: 'Name',
    accessor: 'name',
    Cell: (row) => {
      return (
        <div className="flex items-center gap-4">
          <span>
            <img className="w-12 h-12 rounded-full" src={`${row.row.original.card}`} onError={handleError} alt={row?.cell?.value} />
          </span>{' '}
          {row?.cell?.value}
        </div>
      );
    },
  },
  {
    Header: 'Price',
    accessor: 'price',
    Cell: (row) => {
      if (row.row.original.discount > 0) {
        return (
          <span>
            <del className="text-xs mr-1 text-red-400">{priceFormater(row?.cell?.value)}</del>
            {priceFormater(row.row.original.discountedPrice)}
          </span>
        );
      } else {
        return <span>{priceFormater(row?.cell?.value)}</span>;
      }
    },
  },
  {
    Header: 'Flavour',
    accessor: 'flavour',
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
    Header: 'Quantity',
    accessor: 'quantity',
    Cell: (row) => {
      return <span>{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'Total',
    accessor: '',
    Cell: (row) => {
      return <span>{priceFormater(row.row.original.price * row.row.original.quantity)}</span>;
    },
  },
  {
    Header: 'status',
    accessor: 'sellerStatus',
    Cell: (row) => {
      return (
        <span className="block w-full">
          <span
            className={` inline-block px-3 min-w-[90px] text-center mx-auto py-1 rounded-[999px] bg-opacity-25 ${row?.cell?.value === 0 ? 'text-warning-500 bg-warning-500' : row?.cell?.value === 1 ? 'text-success-500 bg-success-400' : row?.cell?.value === 2 ? 'text-danger-500 bg-danger-500' : row?.cell?.value === 3 ? 'text-main bg-main' : 'text-purple-500 bg-purple-500'}
            
             `}
          >
            {row?.cell?.value === 0 ? 'Pending' : row?.cell?.value === 1 ? 'Accepted' : row?.cell?.value === 2 ? 'Rejected' : row?.cell?.value === 3 ? 'Dispatched' : 'Delivered'}
          </span>
        </span>
      );
    },
  },
];

export const orderProductColumn = [
  {
    Header: 'Name',
    accessor: 'name',
    Cell: (row) => {
      return (
        <div className="flex items-center gap-4">
          <span>
            <img className="w-12 h-12 rounded-full" src={`${row.row.original.card}`} onError={handleError} alt={row?.cell?.value} />
          </span>{' '}
          {row?.cell?.value}
        </div>
      );
    },
  },
  {
    Header: 'Price',
    accessor: 'price',
    Cell: (row) => {
      if (row.row.original.discount > 0) {
        return (
          <span>
            <del className="text-xs mr-1 text-red-400">{priceFormater(row?.cell?.value)}</del>
            {priceFormater(row.row.original.discountedPrice)}
          </span>
        );
      } else {
        return <span>{priceFormater(row?.cell?.value)}</span>;
      }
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
    Header: 'Quantity',
    accessor: 'quantity',
    Cell: (row) => {
      return <span>{row?.cell?.value}</span>;
    },
  },
  {
    Header: 'Total',
    accessor: '',
    Cell: (row) => {
      return <span>{priceFormater(row.row.original.price * row.row.original.quantity)}</span>;
    },
  },
  // {
  //   Header: 'status',
  //   accessor: 'status',
  //   Cell: (row) => {
  //     return (
  //       <span className="block w-full">
  //         <span
  //           className={` inline-block px-3 min-w-[90px] text-center mx-auto py-1 rounded-[999px] bg-opacity-25 ${row?.cell?.value === 1 ? 'text-success-500 bg-success-400' : ''}
  //           ${row?.cell?.value === 0 ? 'text-warning-500 bg-warning-500' : ''}
  //           ${row?.cell?.value === 3 ? 'text-main bg-main' : ''}
  //           ${row?.cell?.value === 2 ? 'text-danger-500 bg-danger-500' : ''}
  //            `}
  //         >
  //           {row?.cell?.value === 0 ? 'Pending' : row?.cell?.value === 1 ? 'Accepted' : row?.cell?.value === 2 ? 'Rejected' : 'Dispatched'}
  //         </span>
  //       </span>
  //     );
  //   },
  // },
];
export const requestColumn = [
  {
    Header: 'Description',
    accessor: 'description',
    Cell: (row) => {
      return <div>{row.cell.value}</div>;
    },
  },
  {
    Header: 'Request Create Time',
    accessor: 'time',
    Cell: (row) => {
      return <div>{row.cell.value}</div>;
    },
  },
  {
    Header: 'Status',
    accessor: 'status',
    Cell: (row) => {
      return (
        <div>
          <span className={`${requestStatus[row.cell.value].class} bg-slate-200 p-1.5 rounded-full`}>{requestStatus[row.cell.value].title}</span>
        </div>
      );
    },
  },
];
