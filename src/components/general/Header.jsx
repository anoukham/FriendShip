"use client";

import { HeartPlus, LogOut, Menu, X } from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import LanguageDropdown from "./LanguageDropdown";
import { useDispatch, useSelector } from "react-redux";
import { useUserProfile } from "@/hooks/useUserProfile";

const Header = () => {
  const [isopen, setIsopen] = useState(false);
  const { data: session, status } = useSession();
  const { t } = useTranslation('common');
  const dispatch = useDispatch();
  const { profile } = useSelector((state) => state);

  // const { data: userData, isLoading: userLoading, error: userError } = useUserProfile();

  useEffect (() => {
    // dispatch(fetchProfile())
  }, [])

  console.log('status', status)
  console.log('session', session)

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
                {t('common.findJobs')}
              </Link>
              <Link className="hover:text-blue-500" href="/companies">
                {t('common.companies')}
              </Link>
              <Link className="hover:text-blue-500" href="/about">
                {t('common.about')}
              </Link>
              <Link className="hover:text-blue-500" href="/how-it-work">
                {t('common.howItWork')}
              </Link>
              <Link className="hover:text-blue-500" href="/contact">
                {t('common.contact')}
              </Link>
            </div>

            <div className="flex justify-end lg:gap-4">
              <Link href="/login" className="lg:hidden bg-gray-200 p-1 rounded">
                {t('common.signIn')}
              </Link>

              <div className="hidden lg:flex gap-2 items-center">

                <button className="text-white text-sm bg-blue-500 py-2 px-4 rounded-full cursor-pointer hover:text-blue-700 hover:bg-blue-200">
                  {t('common.postAJob')}
                </button>
                {
                  status === "authenticated" && session?.user?.type === "PARTNER" ? (
                    <div className="flex gap-2 items-center justify-center cursor-pointer">
                      <Link
                        onClick={() => { }}
                        href="/profilePartner"
                        className="text-sm">
                        {t('common.hi')}, {session?.user.name}
                      </Link>
                      <button className=" cursor-pointer text-sm hover:text-pink-500" onClick={() => signOut()}>
                        <LogOut size={16} />
                      </button>
                    </div>
                  ) : status === "authenticated" && session?.user?.type === "LABOR" ? (
                    <div className="flex gap-2 items-center justify-center cursor-pointer">
                      <Link
                        onClick={() => { }}
                        href="/profile"
                        className="text-sm">
                        {t('common.hi')}, {session?.user.name}
                      </Link>
                      <button className=" cursor-pointer text-sm hover:text-pink-500" onClick={() => signOut()}>
                        <LogOut size={16} />
                      </button>
                    </div>
                  )
                  : (
                    <Link href="/login" className="hover:bg-gray-100 py-2 px-4 rounded-full cursor-pointer text-sm">
                      {t('common.signIn')}
                    </Link>
                  )
                }

                <LanguageDropdown />

              </div>
            </div>
          </div>

          <div
            className={`lg:hidden transition-transform duration-800 ease-in-out
            ${isopen ? "translate-x-0" : "-translate-x-35 pointer-events-none"}
            absolute top-full left-0 w-fit bg-white border`}
          >
            <div className="px-4 py-4 flex flex-col gap-4">
              <Link href="/">{t('common.findJobs')}</Link>
              <Link href="/">{t('common.companies')}</Link>
              <Link href="/about">{t('common.about')}</Link>
              <Link href="/howitwork">{t('common.howItWork')}</Link>
              <Link href="/contact">{t('common.contact')}</Link>

              <hr />

              <button className="text-green-600 font-bold bg-green-100 py-2 rounded">
                {t('common.postAJob')}
              </button>
            </div>
          </div>
        </header>
      </div>
    </>
  );
};

export default Header;
