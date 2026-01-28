"use client";

import { HeartPlus, LogOut, Menu, X } from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const Header = () => {
  const [isopen, setIsopen] = useState(false);
  const { data: session, status } = useSession();
  const  dispatch = useDispatch()
 const auth = useSelector(state=>state.auth)
  return (
    <>
      <div className="bg-white px-4 fixed z-50 w-full border-b border-gray-200">
        <header className=" container mx-auto p-2">
          <div className="grid grid-cols-2 lg:grid-cols-3 items-center">
            <div className="flex items-center gap-2">
              <button onClick={() => setIsopen(!isopen)} className="lg:hidden">
                {isopen ? <X /> : <Menu />}
              </button>

              <HeartPlus className="w-10 h-10 text-blue-500 bg-blue-100 p-2 rounded-xl" />
              <Link href="/" className="font-bold text-xl">
                FriendShip
              </Link>
            </div>

            <div className="hidden lg:flex justify-center items-center gap-4 text-sm">
              <Link className="hover:text-blue-500" href="/find-dream-job">
                Find Jobs
              </Link>
              <Link className="hover:text-blue-500" href="/companies">
                Companies
              </Link>
              <Link className="hover:text-blue-500" href="/about">
                About
              </Link>
              <Link className="hover:text-blue-500" href="/how-it-work">
                How it Work
              </Link>
              <Link className="hover:text-blue-500" href="/contact">
                Contact
              </Link>
            </div>

            <div className="flex justify-end lg:gap-4">
              <Link href="/login" className="lg:hidden bg-gray-200 p-1 rounded">
                Sign In
              </Link>

              <div className="hidden lg:flex gap-4">

                <button className="text-blue-600 text-sm bg-blue-100 py-2 px-4 rounded-full cursor-pointer hover:text-blue-700 hover:bg-blue-200">
                  Post a Job
                </button>
                {
                  status === "authenticated" ? (
                    <div className="flex gap-2 items-center justify-center cursor-pointer">
                      <Link
                      href="/profile"
                      className="text-sm">
                        Hi, {session.user.name}
                      </Link>
                      <button className=" cursor-pointer text-sm hover:text-pink-500" onClick={() => signOut()}>
                        <LogOut size={16} />
                      </button>
                    </div>
                  ) : (
                    <Link href="/login" className="hover:bg-gray-100 py-2 px-4 rounded-full cursor-pointer text-sm">
                      Sign In
                    </Link>
                  )
                }
              </div>
            </div>
          </div>

          <div
            className={`lg:hidden transition-transform duration-800 ease-in-out
            ${isopen ? "translate-x-0" : "-translate-x-35 pointer-events-none"}
            absolute top-full left-0 w-fit bg-white border`}
          >
            <div className="px-4 py-4 flex flex-col gap-4">
              <Link href="/">Find Jobs</Link>
              <Link href="/">Companies</Link>
              <Link href="/about">About</Link>
              <Link href="/howitwork">How it Work</Link>
              <Link href="/contact">Contact</Link>

              <hr />

              <button className="text-green-600 font-bold bg-green-100 py-2 rounded">
                Post a Job
              </button>
            </div>
          </div>
        </header>
      </div>
    </>
  );
};

export default Header;
