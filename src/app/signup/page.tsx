"use client";

import Image from "next/image";
import Link from "next/link";

export default function SignUp() {
  return (
    <section className="min-h-screen bg-background">
      <header className="w-full h-[70px] sm:h-[110px] flex justify-between items-center px-[20px] sm:px-[40px] lg:px-[80px]">
        <Link
          href="/"
          className="font-heading font-extrabold text-[18px] sm:text-[24px] lg:text-[28px]"
        >
          <span className="text-text-primary">Pick</span>
          <span className="text-persimmon">Sure</span>
        </Link>
        <p className="font-body text-text-secondary text-[12px] sm:text-[14px] lg:text-[18px]">
          <span className="hidden sm:inline">
            Already have an account? {"  "}
          </span>
          <Link
            href="/login"
            className="relative font-bold text-persimmon active:text-gold transition-all duration-150 ease-in-out after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-gold after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:ease-out"
          >
            Log in
          </Link>
        </p>
      </header>
      <main className="flex sm:flex-row flex-col-reverse w-full pb-10">
        <div className="w-full sm:w-1/2 sm:min-h-[calc(100vh-110px)] flex flex-col gap-4 items-center justify-center px-[20px] sm:px-[40px] lg:px-[80px] py-10">
          <h1 className="hidden sm:block font-heading font-extrabold text-[28px] lg:text-[30px] bg-clip-text text-transparent bg-[linear-gradient(to_right,#F2E8DA_0%,#83AFC0_25%,#B9A5D0_60%,#E78355_100%)]">
            Join our community of movie &amp; series lovers
          </h1>
          <form className="w-full flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className="font-body font-bold text-text-secondary text-[10px] sm:text-[12px]"
              >
                EMAIL ADDRESS
              </label>
              <input
                type="email"
                id="email"
                placeholder="Enter your email address"
                className="w-full h-[40px] sm:h-[46px] lg:h-[58px] bg-surface border border-2 border-border rounded-[12px] pl-[20px] text-[10px] sm:text-[12px] lg:text-[15px] font-body font-regular text-text-primary placeholder:text-text-secondary hover:border-sky focus:outline-none focus:border-persimmon caret-persimmon transition-all duration-150 ease-in-out"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="username"
                className="font-body font-bold text-text-secondary text-[10px] sm:text-[12px]"
              >
                USERNAME
              </label>
              <input
                type="text"
                id="username"
                placeholder="Choose your username"
                className="w-full h-[40px] sm:h-[46px] lg:h-[58px] bg-surface border border-2 border-border rounded-[12px] pl-[20px] text-[10px] sm:text-[12px] lg:text-[15px] font-body font-regular text-text-primary placeholder:text-text-secondary hover:border-sky focus:outline-none focus:border-persimmon caret-persimmon transition-all duration-150 ease-in-out"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="password"
                className="font-body font-bold text-text-secondary text-[10px] sm:text-[12px]"
              >
                PASSWORD
              </label>
              <input
                type="password"
                id="password"
                placeholder="Choose your password"
                className="w-full h-[40px] sm:h-[46px] lg:h-[58px] bg-surface border border-2 border-border rounded-[12px] pl-[20px] text-[10px] sm:text-[12px] lg:text-[15px] font-body font-regular text-text-primary placeholder:text-text-secondary hover:border-sky focus:outline-none focus:border-persimmon caret-persimmon transition-all duration-150 ease-in-out"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="confirmPassword"
                className="font-body font-bold text-text-secondary text-[10px] sm:text-[12px]"
              >
                CONFIRM PASSWORD
              </label>
              <input
                type="password"
                id="confirmPassword"
                placeholder="Enter your password again"
                className="w-full h-[40px] sm:h-[46px] lg:h-[58px] bg-surface border border-2 border-border rounded-[12px] pl-[20px] text-[10px] sm:text-[12px] lg:text-[15px] font-body font-normal text-text-primary placeholder:text-text-secondary hover:border-sky focus:outline-none focus:border-persimmon caret-persimmon transition-all duration-150 ease-in-out"
              />
            </div>
            <button
              type="submit"
              className="w-full h-[40px] sm:h-[46px] lg:h-[58px] bg-persimmon text-text-on-accent text-[12px] sm:text-[14px] lg:text-[16px] font-body font-bold rounded-[12px] hover:bg-[#F09468] active:bg-[#CF7048] mt-5 cursor-pointer transition-all duration-150 ease-in-out"
            >
              Create my account
            </button>
          </form>
        </div>
        <div className="w-full sm:w-1/2 flex justify-center items-center h-[155px] sm:h-[calc(100vh-110px)] min-pb-[30px]">
          <Image
            src="/images/signup.svg"
            alt="an illustration of a girl signing up"
            width={500}
            height={500}
            className="h-auto w-[205px] sm:w-[374px] lg:w-[500px] xl:w-full sm:max-h-full"
          />
        </div>
        <div className="sm:hidden w-full flex items-center justify-center h-[40px] px-[40px] py-[40px] mb-[30px]">
          <h1 className=" font-heading font-extrabold text-[20px] bg-clip-text text-transparent bg-[linear-gradient(to_right,#F2E8DA_0%,#83AFC0_25%,#B9A5D0_60%,#E78355_100%)]">
            Join our community of movie &amp; series lovers
          </h1>
        </div>
      </main>
    </section>
  );
}
