import { useState } from 'react';
import reviewed from '../data/directory/reviewed.json';
import pa from '../data/directory/PA.json';
import mi from '../data/directory/MI.json';
import co from '../data/directory/CO.json';
import ca from '../data/directory/CA.json';

import ut from '../data/directory/UT.json';
import vt from '../data/directory/VT.json';
import ma from '../data/directory/MA.json';

import tx from '../data/directory/TX.json';
import sd from '../data/directory/SD.json';

import nm from '../data/directory/NM.json';
import ok from '../data/directory/OK.json';
import or from '../data/directory/OR.json';
import wa from '../data/directory/WA.json';

import oh from '../data/directory/OH.json';
import nj from '../data/directory/NJ.json';

import ct from '../data/directory/CT.json';
import ri from '../data/directory/RI.json';
import de from '../data/directory/DE.json';

const licenseDirectories = new Set(['NM', 'OK', 'OR', 'WA', 'OH', 'NJ', 'CT', 'RI', 'DE']);

const directories = {
  CT: { data: ct, coverage: 'Connecticut licensed retail locations with medical, adult-use, or hybrid designations', registry: 'https://data.ct.gov/d/42yd-3x3d' },
  RI: { data: ri, coverage: 'Compassion centers listed by the Rhode Island Cannabis Control Commission', registry: 'https://ccc.ri.gov/cannabis-office/compassion-centers/licensed-compassion-centers' },
  DE: { data: de, coverage: 'Dispensaries listed by the Delaware Office of the Marijuana Commissioner', registry: 'https://omc.delaware.gov/dispensaries/' },
  OH: { data: oh, coverage: 'Active dispensary addresses in the Ohio state licensing map', registry: 'https://com.ohio.gov/divisions-and-programs/cannabis-control/about-dcc/licenses/dispensaries/dispensary-licenses' },
  NJ: { data: nj, coverage: 'New Jersey state directory of medicinal and recreational dispensaries', registry: 'https://www.nj.gov/cannabis/dispensaries/find/' },
  NM: { data: nm, coverage: 'New Mexico cannabis retailer addresses from the CTU directory. Operating status and current stock unconfirmed', registry: 'https://cannabistraininguniversity.com/directory/new-mexico/dispensaries/' },
  OK: { data: ok, coverage: 'Oklahoma medical dispensary addresses from the CTU directory. Operating status and current stock unconfirmed', registry: 'https://cannabistraininguniversity.com/directory/oklahoma/dispensaries/' },
  OR: { data: or, coverage: 'Oregon recreational retailer addresses from the CTU directory. Operating status and current stock unconfirmed', registry: 'https://cannabistraininguniversity.com/directory/oregon/dispensaries/' },
  WA: { data: wa, coverage: 'Washington cannabis retailer addresses from the CTU directory. Operating status and current stock unconfirmed', registry: 'https://cannabistraininguniversity.com/directory/washington/dispensaries/' },

  TX: { data: tx, coverage: 'Prescription pickup sites. Confirm your order and pickup time with your operator before visiting', registry: 'https://www.dps.texas.gov/section/compassionate-use-program/licensed-dispensaries' },
  SD: { data: sd, coverage: 'Partial coverage of South Dakota medical dispensaries with street addresses, including a tribally operated location', registry: 'https://doh.sd.gov/programs/medical-cannabis/medical-cannabis-establishments/establishments-list/' },
  UT: { data: ut, coverage: 'Medical cannabis pharmacies in the Utah directory', registry: 'https://medicalcannabis.utah.gov/pharmacy-locations/' },
  VT: { data: vt, coverage: 'Vermont medical-access dispensary listings', registry: 'https://ccb.vermont.gov/med-dispensaries' },
  MA: { data: ma, coverage: 'Massachusetts medical dispensary listings from the state locator and operators', registry: 'https://masscannabiscontrol.com/where-to-buy/' },
  PA: { data: pa, coverage: 'Pennsylvania Department of Health dispensaries reported with product', registry: 'https://www.pa.gov/agencies/health/programs/medical-marijuana/dispensaries' },
  MI: { data: mi, coverage: 'Partial coverage from JARS and individually reviewed Michigan stores', registry: 'https://www.michigan.gov/cra/verify-a-license-1' },
  CO: { data: co, coverage: 'Partial coverage from LivWell and individually reviewed Colorado stores', registry: 'https://data.colorado.gov/Government/Licensed-Marijuana-Businesses-in-Colorado/93ae-ftjz' },
  CA: { data: ca, coverage: 'Partial coverage from Embarc and individually reviewed California stores', registry: 'https://www.cannabis.ca.gov/resources/search-for-licensed-business/' },
};

export function hasStorefrontLookup(state: string): state is keyof typeof directories {
  return Object.hasOwn(directories, state);
}

export function StorefrontLookup({ state, name }: { state: keyof typeof directories; name: string }) {
  const [query, setQuery] = useState('');
  const { data, coverage, registry } = directories[state];
  const words = query.toLowerCase().trim().split(/\s+/);
  const imported = data.rows.map(row => ({ ...row, asOf: data.asOf }));
  const addressKey = (row: { zip: string; address: string }) => row.zip + '|' + row.address.trim().toLowerCase();
  const importedKeys = new Set(imported.map(addressKey));
  const extra = reviewed.filter(row => row.state === state && !importedKeys.has(addressKey(row)));
  const rows = [...imported, ...extra].sort((a, b) => a.city.localeCompare(b.city) || a.name.localeCompare(b.name));
  const matches = rows.filter(row => {
    const location = [row.name, row.address, row.city, row.zip].join(' ').toLowerCase();
    return words.every(word => location.includes(word));
  });

  return <section className="space-y-4">
    <h2 className="font-serif text-2xl font-black">{name} {state === 'TX' ? 'prescription pickup lookup' : 'dispensary lookup'}</h2>
    <p>{coverage}. {rows.length} locations.</p>
    <p className="text-sm">Check the store’s hours and availability before traveling. <a className="underline" href={registry}>{licenseDirectories.has(state) ? 'Directory source' : 'State licensing directory'}</a></p>
    <label className="block font-semibold">{state === 'UT' || state === 'VT' ? 'Search by city, street, or store name' : 'Search by city, ZIP code, street, or store name'}
      <input type="search" value={query} onChange={event => setQuery(event.target.value)}
        className="block mt-1 w-full rounded-lg border border-slate-400 bg-white p-3 font-normal" />
    </label>
    <p role="status">{matches.length ? `${matches.length} matching locations` : 'No locations in this directory match your search.'}
      {query && <button className="ml-3 underline" onClick={() => setQuery('')}>Clear search</button>}
    </p>
    <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
      {matches.map(row => {
        const address = `${row.address}, ${row.city}, ${state} ${row.zip}`;
        return <li key={address + row.name} className="rounded-xl border border-slate-200 bg-white p-4">
          <h3 className="font-bold">{row.name}</h3><p>{address}</p>
          <p className="text-sm text-slate-600">{state === 'PA' ? 'State report dated' : (['UT', 'VT', 'MA', 'TX'].includes(state) || licenseDirectories.has(state)) ? 'Directory snapshot' : 'Operator listing checked'} {row.asOf}</p>
          <div className="mt-2 flex flex-wrap gap-4 text-sm underline">
            <a href={'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(address)}>Directions</a>
            {state !== 'PA' && !licenseDirectories.has(state) && row.source && <a href={row.source}>Store details</a>}
          </div>
        </li>;
      })}
    </ul>
  </section>;
}
