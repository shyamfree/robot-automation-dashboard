import {
	  LayoutDashboard,
	  PlaySquare,
	  Bug,
	  BarChart3,
	  FileText,
	  ScrollText,
	  Settings,
	  ListChecks,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menuItems = [
	  {
		      title: "Dashboard",
		      path: "/",
		      icon: LayoutDashboard,
		    },
	  {
		      title: "Executions",
		      path: "/executions",
		      icon: PlaySquare,
		    },
	  {
		      title: "Testcases",
		      path: "/testcases",
		      icon: ListChecks,
		    },
	  {
		      title: "Failures",
		      path: "/failures",
		      icon: Bug,
		    },
	  {
		      title: "Analytics",
		      path: "/analytics",
		      icon: BarChart3,
		    },
	  {
		      title: "Reports",
		      path: "/reports",
		      icon: FileText,
		    },
			{
  title: "Logs",
  path: "/logs",
  icon: ScrollText,
},
	  {
		      title: "Settings",
		      path: "/settings",
		      icon: Settings,
		    },
];

function Sidebar() {
	  return (
		      <div className="w-[260px] h-screen bg-[#0B1220] border-r border-[#1E293B] p-5 fixed left-0 top-0">

		        <h1 className="text-2xl font-bold mb-10">
		          ROBOT
		          <span className="text-blue-500"> Dashboard</span>
		        </h1>

		        <div className="flex flex-col gap-2">

		          {menuItems.map((item, index) => {
				            const Icon = item.icon;

				            return (
						                <NavLink
						                  key={index}
						                  to={item.path}
						                  className={({ isActive }) =>
									                  `flex items-center gap-3 p-3 rounded-xl transition-all ${
												                    isActive
												                      ? "bg-blue-600"
												                      : "hover:bg-[#172033]"
												                  }`
									                }
						                >
						                  <Icon size={20} />

						                  <span>{item.title}</span>
						                </NavLink>
						              );
				          })}

		        </div>
		      </div>
		    );
}

export default Sidebar;
