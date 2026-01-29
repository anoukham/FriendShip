"use client";

import { useState, useEffect } from "react";
import { signIn, useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
  LockKeyhole,
  Mail,
  Eye,
  EyeOff,
  Hamburger,
  User,
  BandageIcon,
  BugOff,
  BadgeCheck,
} from "lucide-react";
import PasswordChecker from "./Regiter";
import Header from "@/components/general/Header";
import axios from "axios";
import config from "@/lib/config";

/**
 * Login Page Example
 * Demonstrates NextAuth Credentials provider usage
 */
export default function LoginPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = useTranslation('common');
  const [mode, setMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [active, setActive] = useState("LABOR");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Check for error messages in URL parameters
  useEffect(() => {
    const urlError = searchParams.get("error");
    const message = searchParams.get("message");
    
    if (urlError === "true" && message) {
      setError(decodeURIComponent(message));
    }
  }, [searchParams]);

  // Redirect if already authenticated
  if (status === "authenticated") {
    router.push("/");
    return null;
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const result = await signIn("credentials", {
        username: formData.email,
        password: formData.password,
        type: active,
        redirect: false,
      });

      if (result?.error) {
        // Display the actual error message from backend
        setError(result.error);
      } else if (result?.ok) {
        router.push("/");
        router.refresh();
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
      console.error("Login error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const checks = [
    { label: "At least 7 characters", test: formData.password.length > 6 },
    {
      label: "At least one uppercase letter (A-Z)",
      test: /[A-Z]/.test(formData.password),
    },
    {
      label: "At least one lowercase letter (a-z)",
      test: /[a-z]/.test(formData.password),
    },
    {
      label: "At least one number (0-9)",
      test: /[0-9]/.test(formData.password),
    },
    {
      label: "At least one special character (@$!%?&)",
      test: /[!@#$%^&(),.?":{}|<>]/.test(formData.password),
    },
  ];

  const passedCount = checks.filter((c) => c.test).length;

  return (
    <div className="items-center justify-center bg-gray-50">
      <Header />
      <div className="flex shadow-md pt-[calc(20px+20px)] lg:pt-[calc(30px+30px)] shadow-gray-200 items-center">
        <div className="hidden flex-1/2 lg:block relative">
          <div className="flex flex-col gap-4 absolute bottom-1/5 left-1/6 w-2/3 text-white">
            <div className="flex gap-2 items-center w-fit bg-slate-100/40 px-4 py-1 rounded-full">
              <BadgeCheck size={18} />
              <div>{t('login.trustedByCompanies')}</div>
            </div>
            <div className="text-2xl">{t('login.connectWithTalent')}</div>
            <div className="text-sm">
              {t('login.supportiveNetworking')}
            </div>
          </div>
          <img
            className="rounded-l-xl"
            src="https://tse4.mm.bing.net/th/id/OIP.jWfncVvuLjVrTmFs-Fj7JgHaHD?w=1080&h=1028&rs=1&pid=ImgDetMain&o=7&rm=3"
            alt=""
          />
        </div>
        <div className="flex-1/2">
          {/* LOGIN    */}

          {mode === "login" && (
            <div className="flex flex-col space-y-8 bg-white py-6 px-4 sm:px-18 rounded-r-xl backdrop-blur-sm">
              <div className="text-center">
                <h2 className="mt-6 text-xl sm:text-2xl font-extrabold text-gray-900">
                  {active === "LABOR"
                    ? t('login.welcomeBackJobSeekers')
                    : t('login.welcomeBackEmployer')}
                </h2>

                <p className="text-slate-600 text-xs sm:text-sm text-center">
                  {active === "LABOR"
                    ? t('login.pleaseEnterDetails')
                    : t('login.pleaseEnterDetailsEmployer')}
                </p>
              </div>

              <div className="relative gap-2 text-sm bg-slate-100 rounded-md w-full flex">
                <button
                  onClick={() => setActive("LABOR")}
                  className={`flex gap-2 justify-center items-center relative flex-1/2 z-10 px-4 py-1 md:px-12 md:py-2 transition-colors duration-300 cursor-pointer
              ${active === "LABOR" ? "text-blue-500" : "text-slate-600"}
            `}
                >
                  <User size={16} />
                  <div>{t('login.jobSeekers')}</div>
                </button>
                <button
                  onClick={() => setActive("PARTNER")}
                  className={`flex gap-2  justify-center items-center relative flex-1/2 z-10 px-4 md:px-12 py-1 md:py-2 transition-colors duration-300 cursor-pointer
              ${active === "PARTNER" ? "text-blue-500" : "text-slate-600"}
            `}
                >
                  <BandageIcon size={16} />
                  <div>{t('login.employer')}</div>
                </button>

                <div
                  className={`absolute top-1 bottom-1 w-1/2 rounded-md bg-white transition-all duration-300 ease-in-out
              ${active === "LABOR" ? "left-1" : "left-1/2"}
            `}
                ></div>
              </div>

              {/* Form */}
              <form className=" space-y-6  " onSubmit={handleSubmit}>
                {/* Error Message */}
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative">
                    <span className="block sm:inline text-sm">{error}</span>
                  </div>
                )}

                <div className=" flex flex-col gap-y-6">
                  {/* Email */}
                  <div className="flex flex-col gap-2">
                    <div className="text-sm">{t('login.emailAddress')}</div>
                    {/* <label htmlFor="email" className="sr-only">
                    Email Address
                  </label> */}
                    <div className="relative">
                      <Mail
                        size={18}
                        className="absolute text-slate-600 z-10 top-2.5 left-2"
                      />
                      <input
                        id="email"
                        name="email"
                        // type="email"
                        autoComplete="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="pl-8 bg-slate-100 rounded-sm relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                        placeholder="name@example.com"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between">
                      <div className="text-sm">{t('login.password')}</div>
                      <div className="text-xs">
                        <Link
                          href=""
                          className="text-blue-600 hover:text-blue-500"
                        >
                          {t('login.forgotPassword')}
                        </Link>
                      </div>
                    </div>
                    {/* <label htmlFor="password" className="sr-only">
                    Password
                  </label> */}
                    <div className="relative">
                      <LockKeyhole
                        size={18}
                        className="absolute text-slate-600 z-10 top-2.5 left-2"
                      />

                      <input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        required
                        value={formData.password}
                        onChange={handleChange}
                        className="pl-8 pr-10 bg-slate-100 rounded-sm block w-full px-3 py-2
                        border border-gray-300 placeholder-gray-500 text-gray-900
                        focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        placeholder="Enter your password"
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Remember Me & Forgot Password */}
                {/* <div className="flex items-center justify-between">
                        <div className="flex items-center cursor-pointer">
                            <input
                                id="rememberMe"
                                name="rememberMe"
                                type="checkbox"
                                checked={formData.rememberMe}
                                onChange={handleChange}
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            />
                            <label
                                htmlFor="rememberMe"
                                className="ml-2 block text-sm text-gray-900"
                            >
                                Remember me
                            </label>
                        </div>

                        <div className="text-sm">
                            <Link
                                href="/forgot-password"
                                className="font-medium text-blue-600 hover:text-blue-500"
                            >
                                Forgot password?
                            </Link>
                        </div>
                    </div> */}

                {/* Submit Button */}
                <div>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="shadow-lg shadow-blue-200 group relative cursor-pointer w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-sm text-white bg-blue-500 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <span className="flex items-center">
                        <svg
                          className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        {t('login.signingIn')}
                      </span>
                    ) : (
                      `${t('login.login')} ￫`
                    )}
                  </button>
                </div>
              </form>
              <div className="flex text-slate-600 text-xs">
                <div className="relative step-lineLog flex-1/3"></div>
                <div className="flex-1/3 text-center">{t('login.orContinueWith')}</div>
                <div className="relative flex-1/3 step-lineLog"></div>
              </div>
              <div className="flex justify-center text-sm gap-4">
                <button className="cursor-pointer flex gap-2 border items-center border-slate-300 py-2 px-16 rounded-lg">
                  <Hamburger size={14} />
                  <div>{t('login.google')}</div>
                </button>
                <button className="cursor-pointer flex gap-2 border items-center border-slate-300 py-2 px-16 rounded-lg">
                  <Hamburger size={14} />
                  <div>{t('login.linkedIn')}</div>
                </button>
              </div>
              <div>
                <p className="mt-2 text-center text-xs text-gray-600">
                  {t('login.newToFriendship')}{" "}
                  <span
                    onClick={() => setMode("register")}
                    className="font-medium text-blue-600 hover:text-blue-500 cursor-pointer"
                  >
                    {t('login.createAccount')}
                  </span>
                </p>
              </div>

              {/* Back to Home */}
              <div className="text-center">
                <Link
                  href="/"
                  className="text-xs text-gray-600 hover:text-gray-900"
                >
                  {t('login.backToHome')}
                </Link>
              </div>
            </div>
          )}

          {/* REGISTER     */}

          {mode === "register" && (
            <div className="flex flex-col bg-white py-6 px-18 min-h-[480px] rounded-r-xl backdrop-blur-sm">
              <div className="pb-8 flex flex-col gap-2">
                <h2 className="mt-6 text-2xl font-extrabold text-gray-900">
                  Welcome Back!
                </h2>

                <p className="text-slate-600 text-sm">
                  Start your career journey in minutes.
                </p>
              </div>
              <div className="flex flex-col gap-4 text-sm">
                <button className="cursor-pointer relative flex justify-center border py-2 border-slate-300 rounded-lg">
                  <Hamburger size={16} className="absolute top-2 left-4 text-slate-600" />
                  <div>Continue with Google</div>
                </button>
                <button className="cursor-pointer relative flex justify-center border py-2 border-slate-300 rounded-lg">
                  <Hamburger size={16} className="absolute top-2 left-4 text-blue-400" />
                  <div>Continue with Linkedln</div>
                </button>
              </div>

              <div className="flex py-8 text-slate-600 text-[8px] sm:text-[10px]">
                <div className="relative step-lineLog flex-1/3"></div>
                <div className="flex-1/3 text-center">OR REGISTER WITH EMAIL</div>
                <div className="relative flex-1/3 step-lineLog"></div>
              </div>

              {/* Form */}
              <form className=" space-y-6" onSubmit={handleSubmit}>
                {/* Error Message */}
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative">
                    <span className="block sm:inline">{error}</span>
                  </div>
                )}
                <div className="flex gap-8">
                  <div className="w-full flex flex-col gap-2">
                    <div className="text-sm">First Name</div>
                    <input

                      className="appearance-none bg-slate-100 rounded-sm relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                      placeholder="Jane"
                    />
                  </div>

                  <div className="w-full flex flex-col gap-2">
                    <div className="text-sm">Last Name</div>
                    <input
                      className="appearance-none bg-slate-100 rounded-sm relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div className=" flex flex-col gap-6">
                  {/* Email */}
                  <div className="flex flex-col gap-2">
                    <div className="text-sm">Email Address</div>
                    <label htmlFor="email" className="sr-only">
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="appearance-none bg-slate-100 rounded-sm relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                      placeholder="you@example.com"
                    />
                  </div>

                  {/* Password */}
                  <div className="flex flex-col gap-2">
                    <div className="text-sm">Password</div>
                    <div className="relative">
                      <LockKeyhole
                        size={18}
                        className="absolute text-slate-600 z-10 top-2.5 left-2"
                      />

                      <input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        required
                        value={formData.password}
                        onChange={handleChange}
                        className="pl-8 pr-10 bg-slate-100 rounded-sm block w-full px-3 py-2
                        border border-gray-300 placeholder-gray-500 text-gray-900
                        focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        placeholder="Enter your password"
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                    <div className="grid grid-cols-5 gap-1 ">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <div
                          key={index}
                          className={`h-1 rounded-full transition-colors
                       ${index < passedCount ? "bg-green-400" : "bg-slate-200"}
                        `}
                        ></div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="text-xs flex flex-col gap-2">
                  <div className="flex gap-4 items-center">
                    <input
                      type="checkbox"
                      className="w-4 h-4 accent-slate-500 cursor-pointer"
                    />
                    <div>
                      I agree to the {``}{" "}
                      <span className="text-blue-500">Terms of Service</span>{" "}
                      and {``}{" "}
                      <span className="text-blue-500">Privacy Policy</span>
                    </div>
                  </div>
                  <div className="flex gap-4 items-center">
                    <input
                      type="checkbox"
                      className="w-4 h-4 accent-slate-500 cursor-pointer"
                    />
                    <div>
                      Subscribe to our friendly newsletter for job tips.
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="group relative cursor-pointer w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-sm text-white bg-blue-500 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-100"
                  >
                    {isLoading ? (
                      <span className="flex items-center">
                        <svg
                          className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Signing in...
                      </span>
                    ) : (
                      "Create Account"
                    )}
                  </button>
                </div>
              </form>
              <div className="flex gap-8 justify-center py-8 text-xs text-slate-600">
                <div className="flex gap-2 items-center">
                  <BugOff size={14} />
                  <div>Secure Data</div>
                </div>
                <div className="flex gap-2 items-center">
                  <BugOff size={14} />
                  <div>Free for Job Seekers</div>
                </div>
              </div>

              <div
                onClick={() => setMode("login")}
                className="text-center text-xs text-blue-600 cursor-pointer"
              >
                ← Back to login
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
