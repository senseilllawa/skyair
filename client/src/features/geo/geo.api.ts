import type {
  citiesResponce,
  CountriesResponce,
  LocationResponse,
} from "@/features/geo/type";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const BASE_URL = import.meta.env.VITE_BACK_END_BASE_URL;

export const geoApi = createApi({
  reducerPath: "geodbApi",
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL + "/geo/" }),
  endpoints: (build) => ({
    getCities: build.query<citiesResponce, string>({
      query: (countryCode: string) => `cities/${countryCode}`,
    }),
    getCountries: build.query<CountriesResponce, void>({
      query: () => "countries",
    }),
    getLocations: build.query<
      LocationResponse,
      {
        keyword: string;
        subType?: string;
        "page[limit]"?: number;
        "page[offset]"?: number;
        countryCode?: string;
      }
    >({
      query: (params) => {
        const {
          keyword,
          subType,
          "page[limit]": pageLimit,
          "page[offset]": pageOffset,
          countryCode,
        } = params;
        let url = `locations?keyword=${encodeURIComponent(keyword)}`;
        if (subType) url += `&subType=${subType}`;
        if (countryCode) url += `&countryCode=${countryCode}`;
        if (pageLimit) url += `&page[limit]=${pageLimit}`;
        if (pageOffset) url += `&page[offset]=${pageOffset}`;
        return url;
      },
    }),
  }),
});

export const { useGetCitiesQuery, useGetCountriesQuery, useGetLocationsQuery } =
  geoApi;
