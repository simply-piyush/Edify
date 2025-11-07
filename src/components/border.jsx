export default function Border({ children }) {
    return(
         <div className="sm:bg-neutral-900 sm:min-h-screen sm:flex sm:justify-center sm:items-center sm:pr-3">
        <div className="sm:bg-white sm:rounded-2xl sm:border sm:border-neutral-300 sm:shadow-md sm:w-screen sm:h-[97vh] sm:overflow-hidden sm:flex sm:flex-col">
          <div className="sm:overflow-y-auto sm:h-full">
            {children}
            </div></div></div>
        
    );}