import React, { useEffect, useState } from 'react';
import { Routers } from '../../../constants/Routes';
import { useNavigate } from 'react-router-dom';
import { getUserDashboardStats } from '../../../api/user.api';

const HeaderCard = () => {
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const result = await getUserDashboardStats();
      setData(result?.data); // updated according to API
    };
    fetchData();
  }, []);

  const cards = [
    {
      title: "My Referrals",
      value: data?.downlineCount ?? 0,
      img: "https://img.icons8.com/3d-fluency/94/group--v2.png",
      color: "bg-gradient-to-r from-purple-400 via-pink-400 to-red-400",
      route: Routers.Member,
      pathstate: "All",
    },
    {
      title: "Purchase Wallet",
      value: data?.wallets?.purchaseWallet ?? 0,
      img: "https://img.icons8.com/3d-fluency/94/money-bag.png",
      color: "bg-gradient-to-r from-blue-400 via-teal-400 to-green-400",
      route: Routers.Downline,
    },
    {
      title: "Commission Wallet",
      value: data?.wallets?.commissionWallet ?? 0,
      img: "https://img.icons8.com/3d-fluency/94/stack-of-coins.png",
      color: "bg-gradient-to-r from-purple-400 via-pink-400 to-red-400",
      route: Routers.Member,
      pathstate: "All",
    },
    {
      title: "Referrals Wallet",
      value: data?.wallets?.referralWallet ?? 0,
      img: "https://img.icons8.com/3d-fluency/94/receive-cash.png",
      color: "bg-gradient-to-r from-blue-400 via-teal-400 to-green-400",
      route: Routers.Downline,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((stat, index) => (
        <div
          onClick={() => stat.route && navigate(stat.route, { state: stat.pathstate })}
          key={index}
          className={`px-4 py-3 relative cursor-pointer overflow-hidden text-white ${stat.color} border-2 border-white rounded-xl flex gap-2 justify-between items-center`}
        >
          <div className="space-y-2">
            <h4 className="text-lg font-bold">{stat.title}</h4>
            <h3 className="text-xl font-light">{stat.value}</h3>
          </div>
          <div>
            <img src={stat.img} alt={stat.title} className="w-20 h-20" />
          </div>

          <div className='w-32 h-32 bg-white/10 rounded-full absolute top-10 left-5'></div>
          <div className='w-32 h-32 bg-white/10 rounded-full absolute bottom-10 right-5'></div>
        </div>
      ))}
    </div>
  );
};

export default HeaderCard;
