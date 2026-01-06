// src/components/HeroSection.tsx
import React, { useState, useEffect } from "react";
import { Search, Calendar, Users, ArrowRight, Loader } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks/hooks";
import { setSearchParams, searchBuses } from "../features/buses/busesSlice";

const HeroSection: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { searchParams, isLoading, error } = useAppSelector(
    (state) => state.bus
  );

  // Initialize local state with Redux state
  const [localSearch, setLocalSearch] = useState({
    from: searchParams.from || "",
    to: searchParams.to || "",
    date: searchParams.date || new Date().toISOString().split("T")[0],
    passengers: searchParams.passengers || 1,
  });

  // Sync local state with Redux when it changes
  useEffect(() => {
    setLocalSearch({
      from: searchParams.from || "",
      to: searchParams.to || "",
      date: searchParams.date || new Date().toISOString().split("T")[0],
      passengers: searchParams.passengers || 1,
    });
  }, [searchParams]);

  const popularCities = [
    "Paris",
    "London",
    "Berlin",
    "Rome",
    "Amsterdam",
    "Barcelona",
    "Vienna",
    "Prague",
    "Madrid",
    "Brussels",
  ];

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate inputs
    if (!localSearch.from.trim() || !localSearch.to.trim()) {
      alert("Please enter both source and destination");
      return;
    }

    // Update search params in Redux
    dispatch(setSearchParams(localSearch));

    // Trigger bus search
    try {
      const result = await dispatch(searchBuses(localSearch)).unwrap();

      if (result.length > 0) {
        // Navigate to search results page with search parameters
        navigate("/search-results", {
          state: {
            searchParams: localSearch,
            buses: result,
          },
        });
      } else {
        alert("No buses found for this route. Please try different cities.");
      }
    } catch (error) {
      console.error("Search failed:", error);
      alert("Search failed. Please try again.");
    }
  };

  const handleCityClick = (city: string) => {
    setLocalSearch((prev) => ({
      ...prev,
      to: city,
    }));
  };

  const handleInputChange = (
    field: keyof typeof localSearch,
    value: string | number
  ) => {
    setLocalSearch((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="h-full w-full bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200h20v20H0z%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M1%201v18h18V1z%22%20stroke%3D%22%23ffffff%22%20stroke-width%3D%220.5%22%20fill%3D%22none%22%2F%3E%3C%2Fsvg%3E')]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {/* Error Message */}
        {error && (
          <div className="max-w-4xl mx-auto mb-4">
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              <strong>Error:</strong> {error}
            </div>
          </div>
        )}

        {/* Main Heading - Like your EUROPEAN INTERCITY ROUTES */}
        <div className="text-center mb-8">
          <div className="inline-block bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full mb-4">
            <span className="text-sm font-semibold tracking-wider">
              EUROPEAN INTERCITY ROUTES
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
            BOOK TICKETS ONLINE AND
            <br />
            <span className="text-blue-200">TRAVEL WITH EASE</span>
          </h1>
          <p className="text-xl text-blue-100">
            Around all Europe with comfort and reliability
          </p>
        </div>

        {/* Search Form - Like your booking form */}
        <div className="bg-white rounded-xl shadow-2xl p-6 md:p-8 max-w-4xl mx-auto">
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* From Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <div className="flex items-center">
                    <Search className="w-4 h-4 mr-2 text-blue-600" />
                    From
                  </div>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Select location"
                    value={localSearch.from}
                    onChange={(e) => handleInputChange("from", e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
              </div>

              {/* To Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <div className="flex items-center">
                    <ArrowRight className="w-4 h-4 mr-2 text-blue-600" />
                    To
                  </div>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Select destination"
                    value={localSearch.to}
                    onChange={(e) => handleInputChange("to", e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
              </div>

              {/* Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2 text-blue-600" />
                    Date
                  </div>
                </label>
                <input
                  type="date"
                  value={localSearch.date}
                  onChange={(e) => handleInputChange("date", e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>

              {/* Passengers */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-2 text-blue-600" />
                    Passengers
                  </div>
                </label>
                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={() =>
                      handleInputChange(
                        "passengers",
                        Math.max(1, localSearch.passengers - 1)
                      )
                    }
                    className="p-2 border border-gray-300 rounded-l-lg hover:bg-gray-50 disabled:opacity-50"
                    disabled={localSearch.passengers <= 1}
                  >
                    -
                  </button>
                  <div className="flex-1 p-3 border-t border-b border-gray-300 text-center">
                    {localSearch.passengers} adult
                    {localSearch.passengers > 1 ? "s" : ""}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleInputChange(
                        "passengers",
                        localSearch.passengers + 1
                      )
                    }
                    className="p-2 border border-gray-300 rounded-r-lg hover:bg-gray-50 disabled:opacity-50"
                    disabled={localSearch.passengers >= 10}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Search Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full md:w-auto px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-300 flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader className="w-5 h-5 mr-2 animate-spin" />
                    SEARCHING...
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5 mr-2" />
                    SEARCH BUSES
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Popular Destinations - Like your POPULAR DESTINATIONS */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-700">
                POPULAR DESTINATIONS
              </h3>
              <span className="text-sm text-blue-600">LET'S RIDE TOGETHER</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {popularCities.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => handleCityClick(city)}
                  className={`px-4 py-2 rounded-full text-sm transition ${
                    localSearch.to === city
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 hover:bg-blue-50 text-gray-700 hover:text-blue-700"
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
