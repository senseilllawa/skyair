import { createBrowserRouter } from "react-router-dom";
import App from "@/App";
import Cities from "@/pages/cities";
import Countries from "@/pages/countries";
import FlightResults from "@/pages/flight-results";
import HomePage from "@/pages/home-page";
import HotelDetails from "@/pages/hotel-details";
import HotelResults from "@/pages/hotel-results";
import AboutUs from "@/pages/info-pages/about-us";
import PriorityBoarding from "@/pages/info-pages/priority-boarding";
import PrivacyPolicy from "@/pages/info-pages/privacy-policy";
import RefundPolicy from "@/pages/info-pages/refund-policy";
import TermsOfService from "@/pages/info-pages/terms-of-service";
import Support from "@/pages/support";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "about-us", element: <AboutUs /> },
      { path: "support", element: <Support /> },
      { path: "privacy-policy", element: <PrivacyPolicy /> },
      { path: "terms", element: <TermsOfService /> },
      { path: "refund-policy", element: <RefundPolicy /> },
      { path: "priority-boarding", element: <PriorityBoarding /> },

      { path: "hotels", element: <HotelResults /> },
      { path: "flights", element: <FlightResults /> },
      { path: "hotels/:offerId", element: <HotelDetails /> },

      { path: "countries", element: <Countries /> },
      { path: "cities/:countryCode", element: <Cities /> },
    ],
  },
]);
