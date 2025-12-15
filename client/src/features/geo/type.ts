export type Country = {
  name: string;
  cca2: string;
  flags: {
    png: string;
    svg: string;
  };
  img?: string;
};

export type CountriesResponce = {
  data: Country[];
};

export type City = {
  id: number;
  name: string;
  state_id: number;
  state_code: string;
  state_name: string;
  country_id: number;
  country_code: string;
  country_name: string;
  latitude: string;
  longitude: string;
  wikiDataId: string;
};

export type citiesResponce = {
  data: City[];
};

export type Location = {
  type: string;
  subType: "CITY" | "AIRPORT";
  name: string;
  iataCode: string;
  detailedName?: string;
  geoCode: {
    latitude: number;
    longitude: number;
  };
  address: {
    cityName: string;
    cityCode: string;
    countryName: string;
    regionCode?: string;
  };
  timeZone?: string;
};

export type LocationResponse = {
  meta?: {
    count: number;
    links?: {
      self: string;
      next?: string;
      last?: string;
    };
  };
  data: Location[];
  dictionaries?: {
    locations?: Record<string, string>;
  };
};
