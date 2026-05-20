function Topbar() {
	  return (
		      <div className="h-[80px] border-b border-[#1E293B] flex items-center justify-between px-8 bg-[#081120]">

		        <div>
		          <h1 className="text-2xl font-bold">
		            Enterprise Automation Dashboard
		          </h1>

		          <p className="text-gray-400 text-sm mt-1">
		            Robot Framework Analytics Platform
		          </p>
		        </div>

		        <div className="flex items-center gap-4">

		          <div className="bg-[#172033] px-4 py-2 rounded-xl text-sm">
		            Telecom_Preprod
		          </div>

		          <div className="w-10 h-10 rounded-full bg-blue-500"></div>

		        </div>

		      </div>
		    );
}

export default Topbar;
