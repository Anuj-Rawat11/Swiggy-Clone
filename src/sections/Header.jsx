import React from "react";

const Header = () => {
  return (
    <header className="bg-[#FF5200] text-white font-sans text-base font-bold">
      <nav className="flex container mx-auto justify-between py-8">
        <a href="#">
          <img
            src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png"
            alt="logo"
            className="h-12 w-40"
          />
        </a>
        <div className="flex gap-8 items-center">
          <a href="https://www.swiggy.com/corporate/">Swiggy Corporate</a>
          <a href="https://partner.swiggy.com/food/login">Partner With Us</a>
          <a
            href="#"
            className="flex items-center gap-2 border border-2 py-3 px-5 rounded-xl"
          >
            Get The App
            <svg
              width="21"
              height="21"
              viewBox="0 0 21 21"
              fill="none"
              aria-label="rating-up-down-icon"
              aria-hidden="false"
              strokecolor="#FFFFFF"
              fillcolor="#FFFFFF"
            >
              <path
                d="M12.634 3.45a1 1 0 0 0-1.365 1.462l4.827 4.506c.238.221.44.41.614.577H2.996a1 1 0 0 0 0 2h13.777c-.186.18-.41.39-.677.64l-4.769 4.45a1 1 0 0 0 1.365 1.462l4.817-4.495c.546-.51 1.03-.96 1.367-1.376.365-.449.664-.979.664-1.65 0-.672-.299-1.201-.664-1.65-.338-.415-.821-.866-1.367-1.376z"
                fill="#FFFFFF"
                fill-opacity="0.92"
              ></path>
            </svg>
          </a>
          <div className="bg-black py-3 px-5 rounded-xl">
            <a href="#">Sign in</a>
          </div>
        </div>
      </nav>

      <div className=" pt-16 pb-8 relative">
        <img
          className="absolute top-0 left-0 w-50 h-110"
          src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png"
          alt="veg"
        />
        <div className="container mx-auto w-[70%] text-center text-5xl leading-14">
          Order food & groceries. Discover best restaurants. Swiggy it!
        </div>
        <div className=" mt-6">
          <div className="flex justify-center gap-6 container mx-auto">
            <div className="flex items-center gap-4 bg-white py-4 px-4 rounded-2xl ">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 18 23"
                fill="none"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M10.115 21.8122C12.4772 19.4062 17.7886 13.4751 17.7886 8.78883C17.7886 3.79647 13.9976 0 9.00526 0C4.0129 0 0.210938 3.79647 0.210938 8.78883C0.210938 13.4755 5.52998 19.4073 7.89476 21.8129C8.51149 22.4403 9.49871 22.44 10.115 21.8122ZM8.99988 12.7888C11.4269 12.7888 13.3943 10.8214 13.3943 8.39441C13.3943 5.96745 11.4269 4 8.99988 4C6.57292 4 4.60547 5.96745 4.60547 8.39441C4.60547 10.8214 6.57292 12.7888 8.99988 12.7888Z"
                  fill="#FF5200"
                ></path>
              </svg>
              <input
                className="text-[#02060C99] outline-none"
                placeholder="Enter your delivery location"
              />
              <svg
                width="20"
                height="21"
                viewBox="0 0 20 21"
                fill="none"
                aria-label="rating-down-down-icon"
                aria-hidden="false"
                strokecolor="rgba(2, 6, 12, 0.92)"
                fillcolor="rgba(2, 6, 12, 0.92)"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M1.372 6.15a1.1 1.1 0 0 0-.117 1.552l7.184 8.355.03.035c.149.173.327.381.504.536.212.186.564.427 1.058.427s.847-.24 1.059-.427c.177-.155.355-.363.504-.536l.03-.035 7.12-8.282a1.1 1.1 0 0 0-1.668-1.434l-7.045 8.194-7.108-8.267a1.1 1.1 0 0 0-1.55-.117"
                  fill="rgba(2, 6, 12, 0.92)"
                  fill-opacity="0.92"
                ></path>
              </svg>
            </div>
            <div className="flex items-center gap-4 bg-white py-4 px-4  rounded-2xl ">
              <div className="text-[#02060C73]">
                Search for restaurants,items or more
              </div>
              <svg
                width="20"
                height="21"
                version="1.1"
                id="Layer_1"
                xmlns="http://www.w3.org/2000/svg"
                xmlns:xlink="http://www.w3.org/1999/xlink"
                x="0px"
                y="0px"
                viewBox="0 0 119.828 122.88"
                enable-background="new 0 0 119.828 122.88"
                xml:space="preserve"
              >
                <g>
                  <path d="M48.319,0C61.662,0,73.74,5.408,82.484,14.152c8.744,8.744,14.152,20.823,14.152,34.166 c0,12.809-4.984,24.451-13.117,33.098c0.148,0.109,0.291,0.23,0.426,0.364l34.785,34.737c1.457,1.449,1.465,3.807,0.014,5.265 c-1.449,1.458-3.807,1.464-5.264,0.015L78.695,87.06c-0.221-0.22-0.408-0.46-0.563-0.715c-8.213,6.447-18.564,10.292-29.814,10.292 c-13.343,0-25.423-5.408-34.167-14.152C5.408,73.741,0,61.661,0,48.318s5.408-25.422,14.152-34.166C22.896,5.409,34.976,0,48.319,0 L48.319,0z M77.082,19.555c-7.361-7.361-17.53-11.914-28.763-11.914c-11.233,0-21.403,4.553-28.764,11.914 C12.194,26.916,7.641,37.085,7.641,48.318c0,11.233,4.553,21.403,11.914,28.764c7.36,7.361,17.53,11.914,28.764,11.914 c11.233,0,21.402-4.553,28.763-11.914c7.361-7.36,11.914-17.53,11.914-28.764C88.996,37.085,84.443,26.916,77.082,19.555 L77.082,19.555z" />
                </g>
              </svg>
            </div>
          </div>
        </div>
        <img
          className="absolute top-0 right-0 w-50 h-110"
          src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png"
          alt="sushi"
        />
      </div>
      <div>
        <div className="flex container w-[80%] mx-auto">
          <div>
            <a href="https://www.swiggy.com/restaurants">
              <img
                src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/ec86a309-9b06-48e2-9adc-35753f06bc0a_Food3BU.png"
                alt=""
              />
            </a>
          </div>
          <div>
            <a href="https://www.swiggy.com/instamart?entryId=1234&entryName=mainTileEntry4&v=1">
              <img
                src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b5c57bbf-df54-4dad-95d1-62e3a7a8424d_IM3BU.png"
                alt=""
              />
            </a>
          </div>
          <div>
            <a href="https://www.swiggy.com/dineout">
              <img
                src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b6d9b7ab-91c7-4f72-9bf2-fcd4ceec3537_DO3BU.png"
                alt=""
              />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
