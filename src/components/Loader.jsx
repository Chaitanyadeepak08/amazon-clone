const Loader = () => {
    return (
        <div className="flex justify-center items-center min-h-screen">
            <div className="relative">
                <div className="w-16 h-16 border-4 border-gray-200 border-t-amazon rounded-full animate-spin"></div>
                <div className="mt-4 text-center text-gray-600 font-semibold">Loading...</div>
            </div>
        </div>
    )
}

export default Loader
