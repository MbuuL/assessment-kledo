import { useLoaderData, useSearchParams } from "react-router";

import logo from "./assets/logo.svg";
import provinceIcon from "./assets/province.svg";
import regencyIcon from "./assets/regency.svg";
import districtIcon from "./assets/district.svg";
import Combobox from "./components/Combobox";
import Breadcrumbs from "./components/Breadcrumbs";

import type { LoaderData } from "./Filter.loader";

export default function FilterPage() {
  const { provinces, regencies, districts } = useLoaderData<LoaderData>();
  const [searchParams, setSearchParams] = useSearchParams();

  const provinceId = searchParams.get("province_id")
    ? Number(searchParams.get("province_id"))
    : null;
  const regencyId = searchParams.get("regency_id")
    ? Number(searchParams.get("regency_id"))
    : null;
  const districtId = searchParams.get("district_id")
    ? Number(searchParams.get("district_id"))
    : null;

  const selectedProvince = provinces.find((p) => p.id === provinceId) ?? null;
  const selectedRegency = regencies.find((r) => r.id === regencyId) ?? null;
  const selectedDistrict = districts.find((d) => d.id === districtId) ?? null;

  const filteredRegencies = selectedProvince
    ? regencies.filter((r) => r.province_id === selectedProvince.id)
    : [];

  const filteredDistricts = selectedRegency
    ? districts.filter((d) => d.regency_id === selectedRegency.id)
    : [];

  function handleProvinceChange(name: string) {
    const found = provinces.find((p) => p.name === name);
    if (found) setSearchParams({ province_id: String(found.id) });
  }

  function handleRegencyChange(name: string) {
    const found = filteredRegencies.find((r) => r.name === name);
    if (found)
      setSearchParams({
        province_id: String(provinceId),
        regency_id: String(found.id),
      });
  }

  function handleDistrictChange(name: string) {
    const found = filteredDistricts.find((d) => d.name === name);
    if (found)
      setSearchParams({
        province_id: String(provinceId),
        regency_id: String(regencyId),
        district_id: String(found.id),
      });
  }

  function handleReset() {
    setSearchParams({});
  }

  const breadcrumbs = [
    "Indonesia",
    selectedProvince?.name,
    selectedRegency?.name,
    selectedDistrict?.name,
  ].filter(Boolean) as string[];

  return (
    <div className="flex h-screen w-screen overflow-hidden">
      {/* Side Navbar */}
      <aside className="w-72 shrink-0 bg-white border-r border-slate-200 flex flex-col">
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-100">
          <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center">
            <img src={logo} alt="Logo" className="w-5 h-5" />
          </div>
          <span className="font-semibold text-slate-800 text-sm tracking-wide">
            Frontend Assessment
          </span>
        </div>

        {/* Filter section */}
        <div className="flex flex-col px-6 py-6 space-y-5 overflow-y-auto">
          <p className="text-[10px] font-semibold tracking-widest text-slate-400 uppercase">
            Filter Wilayah
          </p>

          <Combobox
            label="Provinsi"
            icon={provinceIcon}
            iconAlt="Province"
            options={provinces.map((p) => p.name)}
            value={selectedProvince?.name ?? ""}
            onChange={handleProvinceChange}
            placeholder="Pilih Provinsi"
            name="province"
          />

          <Combobox
            label="Kota/Kabupaten"
            icon={regencyIcon}
            iconAlt="Regency"
            options={filteredRegencies.map((r) => r.name)}
            value={selectedRegency?.name ?? ""}
            onChange={handleRegencyChange}
            placeholder="Pilih Kota/Kabupaten"
            disabled={!selectedProvince}
            name="regency"
          />

          <Combobox
            label="Kecamatan"
            icon={districtIcon}
            iconAlt="District"
            options={filteredDistricts.map((d) => d.name)}
            value={selectedDistrict?.name ?? ""}
            onChange={handleDistrictChange}
            placeholder="Pilih Kecamatan"
            disabled={!selectedRegency}
            name="district"
          />
        </div>

        {/* Reset button */}
        <div className="p-6">
          <button
            onClick={handleReset}
            className="w-full flex items-center justify-center gap-2 rounded-xl border-2 border-blue-500 bg-white px-4 py-2.5 text-sm font-semibold text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
          >
            RESET
          </button>
        </div>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar / Breadcrumb */}
        <header className="h-14 bg-white border-b border-slate-200 flex items-center px-6 shrink-0">
          <Breadcrumbs breadcrumbs={breadcrumbs} />
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto flex flex-col items-center p-8 bg-white">
          {!selectedProvince ? (
            <p className="m-auto text-sm text-slate-400">
              Pilih provinsi untuk memulai
            </p>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-evenly w-full">
              {(
                [
                  selectedProvince && {
                    label: "PROVINSI",
                    value: selectedProvince.name,
                  },
                  selectedRegency && {
                    label: "KOTA / KABUPATEN",
                    value: selectedRegency.name,
                  },
                  selectedDistrict && {
                    label: "KECAMATAN",
                    value: selectedDistrict.name,
                  },
                ].filter(Boolean) as { label: string; value: string }[]
              ).map((item, i, arr) => (
                <div
                  key={item.label}
                  className="flex flex-col items-center gap-6"
                >
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-[11px] font-semibold tracking-[0.2em] text-blue-400 uppercase">
                      {item.label}
                    </span>
                    <span className="text-5xl font-extrabold text-slate-900 tracking-tight">
                      {item.value}
                    </span>
                  </div>
                  {i < arr.length - 1 && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5 text-slate-300"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.8}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 5v14m-7-7 7 7 7-7"
                      />
                    </svg>
                  )}
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
