import {
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
  Button,
  Dropdown,
  DropdownHeader,
  DropdownItem,
  DropdownDivider,
  Avatar,
} from "flowbite-react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function AppNavbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();

  return (
    <Navbar
      fluid
      className="sticky top-0 z-50 border-b border-gray-100 bg-white! shadow-xs px-4 sm:px-6 lg:px-8"
    >
      <NavbarBrand as={Link} to="/" className="flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-600 text-white font-extrabold text-base shadow-xs">
          S
        </div>
        <span className="self-center whitespace-nowrap text-xl font-bold tracking-tight text-gray-900">
          ShopHub
        </span>
      </NavbarBrand>

      <div className="flex md:order-2 items-center gap-3">
        <Link
          to="/cart"
          className="p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-xl transition"
          aria-label="View Shopping Cart"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.8}
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"
            />
          </svg>
        </Link>

        {isAuthenticated ? (
          <Dropdown
            arrowIcon={false}
            inline
            label={
              <Avatar
                alt={user?.name || "User"}
                placeholderInitials={
                  user?.name ? user.name.slice(0, 2).toUpperCase() : "U"
                }
                rounded
                size="sm"
                className="cursor-pointer"
              />
            }
          >
            <DropdownHeader>
              <span className="block text-sm font-semibold text-gray-900">
                {user?.name}
              </span>
              <span className="block truncate text-xs font-medium text-gray-500">
                {user?.email}
              </span>
            </DropdownHeader>
            <DropdownItem as={Link} to="/cart">
              My Shopping Cart
            </DropdownItem>
            <DropdownDivider />
            <DropdownItem onClick={logout} className="text-red-600 font-medium">
              Sign out
            </DropdownItem>
          </Dropdown>
        ) : (
          <div className="flex items-center gap-2">
            <Button
              as={Link}
              to="/login"
              color="light"
              size="sm"
              className="font-semibold text-gray-700"
            >
              Log in
            </Button>
            <Button
              as={Link}
              to="/register"
              color="purple"
              size="sm"
              className="font-semibold"
            >
              Register
            </Button>
          </div>
        )}

        <NavbarToggle className="text-gray-600 hover:bg-gray-100" />
      </div>

      <NavbarCollapse>
        <NavbarLink
          as={Link}
          to="/"
          active={location.pathname === "/"}
          className={
            location.pathname === "/"
              ? "text-purple-600! font-semibold bg-transparent!"
              : "text-gray-600! hover:text-purple-600! font-semibold"
          }
        >
          Home
        </NavbarLink>
        <NavbarLink
          as={Link}
          to="/cart"
          active={location.pathname === "/cart"}
          className={
            location.pathname === "/cart"
              ? "text-purple-600! font-semibold bg-transparent!"
              : "text-gray-600! hover:text-purple-600! font-semibold"
          }
        >
          Cart
        </NavbarLink>
      </NavbarCollapse>
    </Navbar>
  );
}
