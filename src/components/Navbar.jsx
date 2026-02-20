import { NavLink } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const base = "px-3 py-2 rounded-lg text-sm font-medium transition";
  const active = "bg-blue-600 text-white shadow-sm";
  const inactive = "text-gray-600 hover:bg-gray-100 hover:text-gray-900";

  const LinkItem = ({ to, children }) => (
    <NavLink
      to={to}
      onClick={() => setOpen(false)}
      className={({ isActive }) => `${base} ${isActive ? active : inactive}`}
    >
      {children}
    </NavLink>
  );

  return (
    <div className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          {/* Logo / Title */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white text-sm font-bold">
              PC
            </div>
            <span className="text-sm font-semibold text-gray-900">
              Production Control
            </span>
          </div>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-2">
            <LinkItem to="/products">Products</LinkItem>
            <LinkItem to="/raw-materials">Raw Materials</LinkItem>
            <LinkItem to="/association">Association</LinkItem>
            <LinkItem to="/production">Production</LinkItem>
          </div>

          {/* Mobile button */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>

        {/* Mobile dropdown */}
        {open && (
          <div className="md:hidden pb-4">
            <div className="mt-2 grid gap-2">
              <LinkItem to="/products">Products</LinkItem>
              <LinkItem to="/raw-materials">Raw Materials</LinkItem>
              <LinkItem to="/association">Association</LinkItem>
              <LinkItem to="/production">Production</LinkItem>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
