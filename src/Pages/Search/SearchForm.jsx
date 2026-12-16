import { FaSearch, FaTint, FaMapMarkerAlt, FaUndo } from 'react-icons/fa';

const selectClass = 'select select-bordered w-full bg-base-100 text-base-content border-base-300 focus:outline-none focus:border-red-500 transition-all duration-200';

const SearchForm = ({
    handleSearch,
    handleClear,
    isLoading,
    bloodGroup,
    setBloodGroup,
    districts,
    district,
    setDistrict,
    upazila,
    setUpazila,
    filteredUpazilas,
    hasFilters,
}) => {
    return (
        <div className="bg-base-200 rounded-2xl shadow-xl border border-base-300 p-6 md:p-8 mb-12">
            <form onSubmit={handleSearch} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                    <div>
                        <label className="label">
                            <span className="label-text text-base-content font-semibold flex items-center gap-2">
                                <FaTint className="text-red-500" /> Blood Group
                            </span>
                        </label>
                        <select
                            name="bloodGroup"
                            value={bloodGroup}
                            onChange={(e) => setBloodGroup(e.target.value)}
                            className={selectClass}
                        >
                            <option value="">Choose Blood Group</option>
                            {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                                <option key={bg} value={bg}>{bg}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="label">
                            <span className="label-text text-base-content font-semibold flex items-center gap-2">
                                <FaMapMarkerAlt className="text-red-500" /> District
                            </span>
                        </label>
                        <select
                            value={district}
                            onChange={(e) => { setDistrict(e.target.value); setUpazila(''); }}
                            className={selectClass}
                        >
                            <option value="">Choose District</option>
                            {districts.map(d => (
                                <option key={d.id} value={d.name}>{d.name}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="label">
                            <span className="label-text text-base-content font-semibold flex items-center gap-2">
                                <FaMapMarkerAlt className="text-red-500" /> Upazila
                            </span>
                        </label>
                        <select
                            value={upazila}
                            onChange={(e) => setUpazila(e.target.value)}
                            disabled={!district}
                            className={`${selectClass} disabled:opacity-60 disabled:cursor-not-allowed`}
                        >
                            <option value="">{district ? 'Choose Upazila' : 'Select district first'}</option>
                            {filteredUpazilas.map(u => (
                                <option key={u.id} value={u.name}>{u.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="btn bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white border-0 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 px-10 font-semibold flex items-center gap-2"
                    >
                        {isLoading ? (
                            <><span className="loading loading-spinner loading-sm"></span>Searching...</>
                        ) : (
                            <><FaSearch /> Search Requests</>
                        )}
                    </button>
                    {hasFilters && (
                        <button
                            type="button"
                            onClick={handleClear}
                            className="btn btn-outline border-base-300 hover:bg-base-300 text-base-content rounded-xl px-6 font-semibold flex items-center gap-2"
                        >
                            <FaUndo size={12} /> Clear Filters
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default SearchForm;
