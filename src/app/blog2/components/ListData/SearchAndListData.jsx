"use client";

import { ChevronDown, Search, User } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNewsInfinite, useCategories, useNewsDetail } from "@/hooks/useNews";
import { setOpenModalBlogDetail, setSelectedNewsId } from "@/store/slices/configSlice";
import { useDebounce } from "@/hooks/useDebounce";
       
const SearchPage = () => {
  const dispatch = useDispatch();
  const [activeCategory, setActiveCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  // useEffect(() => {
  //   console.log('1234')
  // }, [])

  // Debounce search term (300ms delay)
  const debouncedSearchTerm = useDebounce(searchTerm, 5000);

// console.log('searchTerm',searchTerm)

  // Build filters for infinite query
  const filters = {
    condition:{},
    limit: 5,
    keyword: debouncedSearchTerm
  };

  if(activeCategory)
  {
    filters.condition = {categoryCode : { equal: activeCategory }}
  }

  // TanStack Query infinite scroll
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
    isLoading,
    error
  } = useNewsInfinite(filters);

  const { data: categoriesData, isLoading: categoriesLoading, error: categoriesError } = useCategories();
 
  // Combine all pages into one array
  const allNews = data?.pages.flatMap(page => page.data) || [];
  const categories = categoriesData?.data || [];

  // Loading states
  if (isLoading || categoriesLoading) {
    return (
      <div className="container mx-auto flex flex-col gap-12 px-4 py-16">
        <div className="flex justify-center items-center h-64">
          <div className="text-lg">Loading...</div>
        </div>
      </div>
    );
  }

  // Error states
  if (error || categoriesError) {
    return (
      <div className="container mx-auto flex flex-col gap-12 px-4 py-16">
        <div className="flex justify-center items-center h-64">
          <div className="text-lg text-red-600">
            Error: {error?.message || categoriesError?.message}
          </div>
        </div>
      </div>
    );
  }

  const search = () => {
    refetch()
    // console.log('123')
  }

  // console.log('blog', data)
  return (
    <div className="container mx-auto flex flex-col gap-12 px-4 py-16">
      <div className="flex flex-col gap-4 sm:gap-0 sm:flex-row sm:justify-between">
        <div className="flex flex-wrap gap-2 lg:gap-4 items-center">
          {categories.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveCategory(prev => prev === item.code ? null : item.code)}
              className={`
                cursor-pointer text-[10px] p-1 lg:text-xs sm:text-[10px] rounded-sm sm:rounded-lg sm:p-2 md:px-4 md:py-2 border
                transition-all duration-200
                ${activeCategory === item.code
                  ? "bg-black text-white border-black"
                  : "bg-white text-slate-700 border-slate-400/50 hover:bg-slate-100"
                }
              `}
            >
              {item.name}
            </div>
          ))}
        </div>
        <div className="flex relative lg:w-1/4 w-3/5 sm:w-1/3 items-center bg-white rounded-sm sm:rounded-lg border border-slate-300">
          <Search className="absolute left-2 text-gray-400 w-2 h-2 sm:w-6 sm:h-6" />
          <input
            type="text"
            placeholder="Search articles, topics..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={search}
            className="h-6 pl-6 sm:pl-8 lg:pl-10 md:h-4 lg:h-9 w-full text-[8px] sm:text-xs lg:text-sm"
          />
          {searchTerm !== debouncedSearchTerm && (
            <div className="absolute right-2 text-xs text-gray-400">...</div>
          )}
        </div>
      </div>
      <div className="grid grid-cols-1 px-8 md:px-0 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {allNews.map((item, index) => {
          const cat = categories.find(c => c.code === item.categoryCode);

          return (
            <div
              key={item.id}
              onClick={() => {
                dispatch(setSelectedNewsId(item.id));
                dispatch(setOpenModalBlogDetail());
              }}
              className="cursor-pointer bg-white rounded-xl flex flex-col justify-between"
            >
              <div className="">
                <img
                  className="rounded-t-xl w-full"
                  src="https://tse4.mm.bing.net/th/id/OIP.x7VmAb2DUWIrmgh5u2jgZwHaEK?rs=1&pid=ImgDetMain&o=7&rm=3"
                  alt=""
                />
              </div>
              <div className="p-8">
                <div className="flex gap-4 items-center">
                  <div
                    className={`text-xs px-2 rounded-sm ${cat?.name === "Business"
                      ? "bg-green-100 text-green-600"
                      : cat?.name === "Company Events"
                        ? "bg-blue-100 text-blue-600"
                        : cat?.name === "Technology"
                          ? "bg-red-100 text-red-600"
                          : cat?.name === "Career Advice"
                            ? "bg-purple-100 text-purple-600"
                            : cat?.name === "Market Trends"
                              ? "bg-orange-100 text-orange-600"
                              : "bg-pink-100 text-pink-600"
                      }`}
                  >
                    {cat?.name}
                  </div>
                  <div className="text-xs text-slate-600">
                    {" "}
                    {new Date(item.created).toLocaleString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                </div>
                <div className="flex flex-col my-4">
                  <div className="font-semibold text-sm">{item.title}</div>
                  <div className="text-slate-600 text-sm line-clamp-2">
                   <p dangerouslySetInnerHTML={{ __html: item.description }}></p>
                  </div>
                </div>
                <hr className="text-slate-300" />
                <div className="flex mt-4 items-center gap-4">
                  <div className="bg-amber-200 rounded-full p-1">
                    <User className="w-3 h-3 sm:w-8 sm:h-8 text-slate-400" />
                  </div>
                  <div>
                    <div className="text-sm">{item.name}</div>
                    <div className="text-xs text-slate-600">{item.slug}</div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex justify-center">
        {hasNextPage && (
          <div
            onClick={() => fetchNextPage()}
            className="cursor-pointer flex items-center gap-2 bg-white w-fit px-4 py-1 sm:px-6 sm:py-2 rounded-lg border border-slate-300"
          >
            <button className={`cursor-pointer text-xs sm:text-sm ${isFetchingNextPage ? 'opacity-50' : ''}`}>
              {isFetchingNextPage ? 'Loading...' : 'Load More Articles'}
            </button>
            <ChevronDown className="transition-transform" />
          </div>
        )}
      </div>
      {/* <div className="w-full flex justify-center items-center">
        <ModalDetail />
      </div> */}
    </div >
  );
};

export default SearchPage;
