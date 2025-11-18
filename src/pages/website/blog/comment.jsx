/* eslint-disable react/prop-types */
import NoProfile from '@/assets/images/avatar/NoProfile.png';
import moment from 'moment/moment';

function Comment({ data }) {
  return (
    <div className="rounded-md bg-slate-50 shadow  space-y-3 p-4 mt-2 max-w-md">
      <div className="flex items-center gap-2">
        <span className="w-8 h-8">
          <img className="rounded-full" src={data?.profile} alt="profile picture" onError={(e) => (e.target.src = NoProfile)} />
        </span>
        <div className="w-full flex flex-col">
          <span>{data?.name}</span>
          <p className="text-xs">Posted on: {moment(data?.time).format('DD/MM/YYYY')}</p>
        </div>
      </div>
      <hr />
      <div className="text-xs">{data?.comment}</div>
    </div>
  );
}

export default Comment;
