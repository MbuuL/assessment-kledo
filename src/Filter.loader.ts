type Province = { id: number; name: string };
type Regency = { id: number; name: string; province_id: number };
type District = { id: number; name: string; regency_id: number };

export type LoaderData = {
  provinces: Province[];
  regencies: Regency[];
  districts: District[];
};

export async function loader(): Promise<LoaderData> {
  const [provinces, regencies, districts] = await Promise.all([
    fetch("/data/provinces.json").then((r) => r.json()),
    fetch("/data/regencies.json").then((r) => r.json()),
    fetch("/data/districts.json").then((r) => r.json()),
  ]);
  return { provinces, regencies, districts };
}
