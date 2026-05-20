import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

function MainLayout({ children }) {
	  return (
		      <div className="bg-[#081120] min-h-screen text-white">

		        <Sidebar />

		        <div className="ml-[260px]">

		          <Topbar />

		          <div className="p-6">
		            {children}
		          </div>

		        </div>

		      </div>
		    );
}

export default MainLayout;
