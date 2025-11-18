// import { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { websiteRoutes } from "../../../constant/routes";
const BlinkerMenu = () => {
  return (
    <div className="flex">
      <div className="flex items-center gap-2">
        <div className="example-1-white" />
        <Link to={websiteRoutes.pricingPlans} className="text-sm">
          Pricing Plan
        </Link>
      </div>
      <div className="flex items-center gap-2">
        <div className="example-1-white" />
        <Link to={websiteRoutes.helpCenter} className="text-sm">
          Help Center
        </Link>
      </div>
    </div>
  );
};

export default BlinkerMenu;
