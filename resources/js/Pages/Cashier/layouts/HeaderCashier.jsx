import React from "react";
import {
  Menu,
  ChevronDown,
  Monitor,
  Maximize2,
  Sun,
} from "lucide-react";

const HeaderCashier = ({onToggleMenu}) => {
  return (
    <div className="flex items-center justify-between w-full px-4 bg-white border-b h-14">
      {/* LEFT */}
      <div className="flex items-center gap-4">
        <button onClick={onToggleMenu} className="p-2 rounded-lg hover:bg-gray-100">
          <Menu size={20} />
        </button>

        {/* <button className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-gray-100">
          <span>Dinner Menu</span>
          <ChevronDown size={16} />
        </button>

        <button className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-gray-100">
          <Monitor size={16} />
          <span>Bakery Counter (POS)</span>
          <ChevronDown size={16} />
        </button> */}
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-3">
        <button className="p-2 rounded-lg hover:bg-gray-100">
          <Maximize2 size={18} />
        </button>

        <button className="p-2 rounded-lg hover:bg-gray-100">
          <Sun size={18} />
        </button>

        <button className="flex items-center gap-1 px-3 py-2 text-sm rounded-lg hover:bg-gray-100">
          <span>EN</span>
          <ChevronDown size={14} />
        </button>

        <div className="flex items-center justify-center font-bold text-white bg-orange-500 rounded-full w-9 h-9">
          C
        </div>
      </div>
    </div>
  );
};

export default HeaderCashier;
