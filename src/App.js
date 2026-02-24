const steps = ["Learn React", "Apply for Jobs", "Invest your new income"];
function App() {
  return (
    <div className="p-10 border-5 border-red-400 relative">
      <span className="absolute right-8 top-8 font-semibold text-3xl cursor-pointer">
        &times;
      </span>
      <div className="border-3 m-5 p-5 border-amber-400 flex items-center flex-col gap-20 bg-blue-100/25">
        <div className="border-2 border-green-600 flex justify-between w-full">
          <div className="round-steps bg-blue-700 text-white">1</div>
          <div className="round-steps">2</div>
          <div className="round-steps">3</div>
        </div>

        <p className="text-lg font-semibold border-2 border-orange-300">
          Step 1: Learn React
        </p>

        <div className="flex justify-between w-full border-2 border-red-300">
          <button className="py-3 px-6 bg-blue-700 text-white rounded-full hover:cursor-pointer ">
            Previous
          </button>
          <button className="py-3 px-6 bg-blue-700 text-white rounded-full hover:cursor-pointer ">
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
