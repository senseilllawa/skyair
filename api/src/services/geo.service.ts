import { Country, CountryImage, RawCountry } from "@src/types/geo.types";
import axios from "axios";
import countryImages from "@src/data/counties.images.json" assert { type: "json" };
import { redisClient } from "@src/lib/redis";
import { locationValidation } from "@src/validations/amadeus.scheme";
import { amadeusClient } from "@src/lib/amadeus.client";
import z from "zod";

const bannedCountries = new Set([
  "Afghanistan",
  "Syria",
  "Yemen",
  "South Sudan",
  "Russia",
  "Belarus",
  "North Korea",
  "Haiti",
  "Palestine",
  "Kosovo",
  "Somaliland",
  "Transnistria",
  "South Ossetia",
  "Abkhazia",
  "Nagorno-Karabakh",
  "Western Sahara",
  "Vatican City",
  "Gibraltar",
  "Isle of Man",
  "Jersey",
  "Guernsey",
  "San Marino",
  "Monaco",
  "Liechtenstein",
  "Andorra",
  "Tuvalu",
  "Nauru",
  "Åland Islands",
  "Aruba",
  "Anguilla",
  "Bouvet Island",
  "British Indian Ocean Territory",
  "British Virgin Islands",
  "Christmas Island",
  "Cocos (Keeling) Islands",
  "Cook Islands",
  "Curaçao",
  "Falkland Islands",
  "French Guiana",
  "French Southern and Antarctic Lands",
  "Greenland",
  "Niue",
  "Tokelau",
  "Pitcairn Islands",
  "Antarctica",
  "Saint Helena",
  "Sint Maarten",
  "Turks and Caicos Islands",
  "Montserrat",
  "Norfolk Island",
  "Saint Pierre and Miquelon",
  "Wallis and Futuna",
  "Palau",
  "Marshall Islands",
  "Micronesia",
  "Northern Mariana Islands",
  "American Samoa",
  "Guam",
  "Bermuda",
  "Iran",
  "Iraq",
  "Libya",
  "Saint Barthélemy",
  "Saint Martin",
  "South Georgia",
  "Svalbard and Jan Mayen",
  "United States Minor Outlying Islands",
  "Mayotte",
  "Heard Island and McDonald Islands",
  "Somalia",
  "Lebanon",
]);

const AMADEUS_LOCATION_URL =
  "https://api.amadeus.com/v1/reference-data/locations";

export const getCountries = async (): Promise<Country[]> => {
  const key = `countries:v2`;
  const cached = await redisClient.get(key);

  if (cached) {
    return JSON.parse(cached);
  }

  const response = await axios.get<RawCountry[]>(
    "https://restcountries.com/v3.1/all?fields=name,cca2,flags"
  );

  const imageMap = new Map(
    (countryImages as unknown as CountryImage[]).map((img) => [
      img.cca2,
      img.country_image,
    ])
  );

  const result: Country[] = response.data
    .filter((c) => !bannedCountries.has(c.name.common))
    .map((c) => ({
      name: c.name.common,
      cca2: c.cca2,
      flags: c.flags,
      img: imageMap.get(c.cca2),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));

  await redisClient.set(key, JSON.stringify(result), { EX: 60 * 60 * 24 });

  return result;
};

export const getLocation = async ({
  keyword,
  subType = "CITY,AIRPORT",
  view = "FULL",
  "page[limit]": pageLimit = 10,
  "page[offset]": pageOffset = 0,
  countryCode,
}: z.infer<typeof locationValidation>) => {
  const response = await amadeusClient.get(AMADEUS_LOCATION_URL, {
    params: {
      keyword,
      subType,
      view,
      "page[limit]": pageLimit,
      "page[offset]": pageOffset,
      countryCode,
    },
  });

  return response.data;
};
