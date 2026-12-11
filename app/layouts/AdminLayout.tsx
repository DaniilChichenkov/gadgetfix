import { Home, Menu } from "lucide-react";

// Logos
import LogoSM from "~/src/gadgetFixLogoSM.png";
import LogoMD from "~/src/gadgetFixLogoMD.png";
import LogoLG from "~/src/gadgetFixLogoLG.png";

const AdminLayout = () => {
  return (
    <div className="drawer">
      <input id="admin-drawer" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content">
        {/* Page content here */}
        <div className="navbar bg-white shadow-sm">
          <div className="flex-none">
            <label htmlFor="admin-drawer" className="btn btn-square btn-ghost">
              <Menu className="inline-block h-5 w-5" />
            </label>
          </div>
          <div className="flex-1">
            <a className="btn btn-ghost text-xl">Панель управления</a>
          </div>
          <div className="flex-none">
            <button className="btn btn-square btn-ghost">
              <svg
                aria-label="More"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="inline-block h-5 w-5 stroke-current"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"
                ></path>{" "}
              </svg>
            </button>
          </div>
        </div>

        <section className="min-w-dvw min-h-dvh bg-blue-50"></section>
      </div>
      <div className="drawer-side">
        <label
          htmlFor="admin-drawer"
          aria-label="close sidebar"
          className="drawer-overlay"
        ></label>
        <ul className="menu bg-base-200 min-h-full w-80 p-4">
          {/* Sidebar content here */}
          <li>
            <div className="w-full flex flex-col items-start gap-0">
              <img
                src={LogoLG}
                alt="GADGET"
                className="block w-28 md:w-36 lg:w-44 h-auto object-contain object-left -translate-x-4 md:-translate-x-5 lg:-translate-x-6"
              />
              <p className="m-0 p-0 text-xs md:text-sm text-slate-600">
                Панель управления
              </p>
            </div>
          </li>

          <li>
            <a>Sidebar Item 1</a>
          </li>
          <li>
            <a>Sidebar Item 2</a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default AdminLayout;
