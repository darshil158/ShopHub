import {
  Footer,
  FooterCopyright,
  FooterLinkGroup,
  FooterLink,
} from "flowbite-react";
import { Link } from "react-router-dom";

export default function AppFooter() {
  return (
    <Footer
      container
      className="mt-auto rounded-none border-t border-gray-100 bg-white! shadow-none px-4 sm:px-6 lg:px-8 py-6"
    >
      <div className="w-full max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-600 text-white font-extrabold text-xs">
            S
          </div>
          <span className="text-sm font-bold text-gray-900">
            ShopHub Storefront
          </span>
        </div>

        <FooterCopyright
          by="ShopHub Inc."
          year={new Date().getFullYear()}
          className="text-xs text-gray-500"
        />

        <FooterLinkGroup className="flex gap-4 text-xs font-medium mt-0">
          <FooterLink
            as={Link}
            to="/"
            className="text-gray-500 hover:text-purple-600 me-0!"
          >
            Home
          </FooterLink>
          <FooterLink
            as={Link}
            to="/cart"
            className="text-gray-500 hover:text-purple-600 me-0!"
          >
            Cart
          </FooterLink>
          <FooterLink
            as={Link}
            to="/admin/login"
            className="text-gray-400 hover:text-gray-700 underline me-0!"
          >
            Admin Portal
          </FooterLink>
        </FooterLinkGroup>
      </div>
    </Footer>
  );
}
