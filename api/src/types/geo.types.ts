export type RawCountry = {
  name: { common: string };
  cca2: string;
  flags: { png: string; svg: string };
};

export type Country = {
  name: string;
  cca2: string;
  flags: {
    png: string;
    svg: string;
  };
  img?: string;
};

export type CountryImage = {
  cca2: string;
  country_image: string;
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
