import { useMemo, useState } from "react";
import {
  cropRecommendations,
  dataSources,
  farmingCalendar,
  fishZones,
  malaysiaAreas,
  marketplaceLeads,
  marketPrices,
  salesPlaces,
  seaForecasts,
  type DataSourceRef,
  type SafetyLevel,
} from "./data";
import "./App.css";

type StatusMeta = {
  label: string;
  className: string;
  description: string;
};

const safetyMeta: Record<SafetyLevel, StatusMeta> = {
  Selamat: {
    label: "Selamat",
    className: "status-safe",
    description: "Sesuai untuk operasi biasa dengan pemantauan standard.",
  },
  "Berhati-hati": {
    label: "Berhati-hati",
    className: "status-caution",
    description: "Semak semula angin, hujan dan jarak sebelum bergerak.",
  },
  Bahaya: {
    label: "Bahaya",
    className: "status-danger",
    description: "Elakkan operasi sehingga amaran cuaca reda.",
  },
};

const currency = new Intl.NumberFormat("ms-MY", {
  style: "currency",
  currency: "MYR",
});

const tripCalculatorSource: DataSourceRef = {
  name: "Input pengguna + harga ikan contoh LKIM",
  url: "https://www.lkim.gov.my",
  note: "Kos operasi dikira daripada input pengguna. Harga rujukan hasil tangkapan dalam demo ini menggunakan data contoh untuk integrasi LKIM.",
};

const diseaseAdvisorySource: DataSourceRef = {
  name: "Data contoh MVP - MARDI / DOA",
  url: "https://www.mardi.gov.my",
  note: "Keputusan penyakit ialah simulasi UI. Model sebenar perlu dilatih menggunakan dataset imej daun dan panduan rawatan MARDI/DOA.",
};

function formatSourceName(name: string) {
  return name
    .replace("Data contoh MVP - ", "")
    .replace("Input pengguna + harga ikan contoh ", "Input pengguna + ");
}

function App() {
  const [selectedSeaLocation, setSelectedSeaLocation] = useState(
    seaForecasts[0].location,
  );
  const [selectedArea, setSelectedArea] = useState(cropRecommendations[1].area);
  const [tripDistanceKm, setTripDistanceKm] = useState(24);
  const [fuelUsePerKm, setFuelUsePerKm] = useState(1.7);
  const [expectedCatchKg, setExpectedCatchKg] = useState(80);
  const [dieselPrice, setDieselPrice] = useState(2.15);
  const [diseaseFileName, setDiseaseFileName] = useState("");
  const [salesCategory, setSalesCategory] = useState<"Semua" | "Nelayan" | "Petani">(
    "Semua",
  );
  const [selectedMalaysiaArea, setSelectedMalaysiaArea] = useState(
    malaysiaAreas[0].name,
  );
  const [regionFilter, setRegionFilter] = useState<
    "Semua" | "Utara" | "Tengah" | "Selatan" | "Pantai Timur" | "Borneo"
  >("Semua");

  const selectedForecast = useMemo(
    () =>
      seaForecasts.find((forecast) => forecast.location === selectedSeaLocation) ??
      seaForecasts[0],
    [selectedSeaLocation],
  );

  const selectedCrop = useMemo(
    () =>
      cropRecommendations.find((crop) => crop.area === selectedArea) ??
      cropRecommendations[0],
    [selectedArea],
  );

  const tongkolMarketPrice = marketPrices.find(
    (price) => price.item === "Ikan Tongkol",
  );
  const tongkolPrice = tongkolMarketPrice?.price ?? 12;
  const estimatedFuelCost = tripDistanceKm * fuelUsePerKm * dieselPrice;
  const estimatedRevenue = expectedCatchKg * tongkolPrice;
  const estimatedProfit = estimatedRevenue - estimatedFuelCost;

  const topFishZone = fishZones.reduce((best, zone) =>
    zone.probability > best.probability ? zone : best,
  );

  const filteredSalesPlaces = useMemo(
    () =>
      salesCategory === "Semua"
        ? salesPlaces
        : salesPlaces.filter((place) => place.category === salesCategory),
    [salesCategory],
  );

  const selectedNationalArea = useMemo(
    () =>
      malaysiaAreas.find((area) => area.name === selectedMalaysiaArea) ??
      malaysiaAreas[0],
    [selectedMalaysiaArea],
  );

  const filteredMalaysiaAreas = useMemo(
    () =>
      regionFilter === "Semua"
        ? malaysiaAreas
        : malaysiaAreas.filter((area) => area.region === regionFilter),
    [regionFilter],
  );

  return (
    <main className="app-shell">
      <nav className="top-nav" aria-label="Navigasi utama">
        <a className="brand-mark" href="#">
          <span>SA</span>
          Smart AgroMarin
        </a>
        <div className="nav-links">
          <a href="#cerita">Cerita Sistem</a>
          <a href="#liputan">Liputan Malaysia</a>
          <a href="#jualan">Tempat Jualan</a>
          <a href="#nelayan">Nelayan</a>
          <a href="#petani">Petani</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">MVP Dashboard Malaysia</p>
          <h1>Smart Agro & Fisherman Assistant Malaysia</h1>
          <p>
            Platform ringkas untuk membantu nelayan dan petani membuat keputusan
            harian berdasarkan cuaca, peta risiko, harga pasaran dan cadangan
            operasi.
          </p>
          <div className="hero-actions">
            <a href="#cerita" className="button primary">
              Cerita Sistem
            </a>
            <a href="#nelayan" className="button primary">
              Modul Nelayan
            </a>
            <a href="#petani" className="button secondary">
              Modul Petani
            </a>
            <a href="#jualan" className="button secondary">
              Tempat Jualan
            </a>
            <a href="#liputan" className="button secondary">
              Liputan Malaysia
            </a>
          </div>
        </div>

        <div className="hero-panel">
          <span className={`status-pill ${safetyMeta[selectedForecast.safety].className}`}>
            {safetyMeta[selectedForecast.safety].label}
          </span>
          <h2>{selectedForecast.location}</h2>
          <p>{selectedForecast.warning}</p>
          <div className="mini-grid">
            <Metric label="Ombak" value={`${selectedForecast.waveHeightM} m`} />
            <Metric label="Angin" value={`${selectedForecast.windKmh} km/j`} />
            <Metric label="Hujan" value={`${selectedForecast.rainChance}%`} />
          </div>
          <SourceNote source={selectedForecast.source} compact />
        </div>
      </section>

      <section className="overview-grid">
        <InsightCard
          label="Zon Ikan Terbaik"
          title={topFishZone.name}
          value={`${topFishZone.probability}%`}
          detail={`${topFishZone.distanceKm} km ${topFishZone.bearing}, target ${topFishZone.species}`}
          source={topFishZone.source}
        />
        <InsightCard
          label="Anggaran Untung Trip"
          title="Bot pesisir"
          value={currency.format(estimatedProfit)}
          detail={`${expectedCatchKg} kg tangkapan, kos minyak ${currency.format(estimatedFuelCost)}`}
          source={tripCalculatorSource}
        />
        <InsightCard
          label="Tanaman Sesuai"
          title={selectedCrop.area}
          value={selectedCrop.crop}
          detail={`${selectedCrop.suitability}% sesuai, hasil ${selectedCrop.expectedYield}`}
          source={selectedCrop.source}
        />
        <InsightCard
          label="Harga Sedang Naik"
          title="Pasaran semasa"
          value="Cili & Tongkol"
          detail="Gunakan data FAMA dan LKIM untuk keputusan jualan."
          source={tongkolMarketPrice?.source ?? marketPrices[0].source}
        />
        <InsightCard
          label="Liputan Kawasan"
          title="Malaysia"
          value={`${malaysiaAreas.length} kawasan`}
          detail="Semua negeri dan Wilayah Persekutuan ada ringkasan agro-maritim."
          source={selectedNationalArea.source}
        />
      </section>

      <section id="cerita" className="module-section story-section">
        <div className="section-heading">
          <p className="eyebrow">Cerita Sistem</p>
          <h2>Menghubungkan petani, nelayan, data dan agensi dalam satu platform</h2>
          <p>
            Sistem ini direka sebagai pembantu keputusan harian dan dashboard
            penyelarasan nasional. Ia menggabungkan data cuaca, laut, pertanian,
            harga dan lokasi jualan supaya komuniti lapangan dan agensi boleh
            bertindak atas maklumat yang sama.
          </p>
        </div>

        <div className="story-hero-card">
          <div>
            <p className="eyebrow">Tujuan Utama</p>
            <h3>Satu pusat maklumat agro-maritim Malaysia</h3>
            <p>
              Daripada amaran laut hingga cadangan tanaman, sistem ini menjadi
              jambatan antara data awam, operasi lapangan, pemborong, koperasi
              dan perancang dasar.
            </p>
          </div>
          <div className="agency-flow" aria-label="Aliran penghubung rentas agensi">
            <span>Data</span>
            <strong>Sistem</strong>
            <span>Agensi</span>
            <span>Petani</span>
            <strong>Keputusan</strong>
            <span>Nelayan</span>
          </div>
        </div>

        <div className="content-grid four-columns">
          <article className="card story-card">
            <span className="story-number">01</span>
            <h3>Objektif Sistem</h3>
            <p>
              Membantu pengguna membuat keputusan lebih cepat tentang cuaca,
              keselamatan laut, tanaman sesuai, harga pasaran dan tempat jualan.
            </p>
          </article>

          <article className="card story-card">
            <span className="story-number">02</span>
            <h3>Siapa Terlibat</h3>
            <p>
              Nelayan, petani, pemborong, koperasi, FAMA, LKIM, DOA, MARDI,
              METMalaysia, kerajaan negeri dan kementerian berkaitan.
            </p>
          </article>

          <article className="card story-card">
            <span className="story-number">03</span>
            <h3>Data Digunakan</h3>
            <p>
              Cuaca, ramalan laut, suhu permukaan laut, harga ikan, harga hasil
              tani, jenis tanah, kalendar tanaman, lokasi jualan dan input IoT.
            </p>
          </article>

          <article className="card story-card">
            <span className="story-number">04</span>
            <h3>Peranan Rentas Agensi</h3>
            <p>
              Menyatukan data berlainan agensi dalam paparan mudah faham supaya
              bantuan, amaran, pasaran dan tindakan lapangan boleh diselaraskan.
            </p>
          </article>
        </div>
      </section>

      <section id="liputan" className="module-section malaysia-section">
        <div className="section-heading">
          <p className="eyebrow">Liputan Malaysia</p>
          <h2>Data contoh untuk semua negeri dan Wilayah Persekutuan</h2>
          <p>
            Pilih kawasan untuk lihat fokus tanaman, perikanan, hub pasaran,
            risiko utama dan use case pilot. Data ini disediakan sebagai rangka
            MVP sebelum integrasi dataset rasmi mengikut daerah.
          </p>
        </div>

        <div className="area-controls">
          <label className="field area-select">
            <span>Pilih kawasan</span>
            <select
              value={selectedMalaysiaArea}
              onChange={(event) => setSelectedMalaysiaArea(event.target.value)}
            >
              {malaysiaAreas.map((area) => (
                <option key={area.name} value={area.name}>
                  {area.name}
                </option>
              ))}
            </select>
          </label>

          <div className="region-toolbar" aria-label="Tapis mengikut region">
            {(["Semua", "Utara", "Tengah", "Selatan", "Pantai Timur", "Borneo"] as const).map(
              (region) => (
                <button
                  key={region}
                  className={regionFilter === region ? "active" : ""}
                  onClick={() => setRegionFilter(region)}
                  type="button"
                >
                  {region}
                </button>
              ),
            )}
          </div>
        </div>

        <div className="content-grid two-columns">
          <article className="card national-card">
            <div className="card-heading">
              <div>
                <p className="eyebrow">{selectedNationalArea.category}</p>
                <h3>{selectedNationalArea.name}</h3>
              </div>
              <span className="tag">{selectedNationalArea.region}</span>
            </div>

            <div className="national-map">
              <span>{selectedNationalArea.coastalHub}</span>
            </div>

            <div className="area-summary-grid">
              <Metric label="Tanaman cadangan" value={selectedNationalArea.recommendedCrop} />
              <Metric label="Hub pasaran" value={selectedNationalArea.marketHub} />
              <Metric label="Risiko utama" value={selectedNationalArea.mainRisk} />
            </div>

            <div className="produce-tags">
              {selectedNationalArea.agroFocus.map((item) => (
                <span key={`${selectedNationalArea.name}-${item}`}>{item}</span>
              ))}
              {selectedNationalArea.fisheryFocus.map((item) => (
                <span key={`${selectedNationalArea.name}-${item}`}>{item}</span>
              ))}
            </div>

            <div className="advisory-box">
              <strong>Use case pilot</strong>
              <p>{selectedNationalArea.pilotUseCase}</p>
            </div>

            <SourceNote source={selectedNationalArea.source} />
          </article>

          <article className="card">
            <div className="card-heading">
              <div>
                <p className="eyebrow">Senarai Kawasan</p>
                <h3>{filteredMalaysiaAreas.length} kawasan dipaparkan</h3>
              </div>
              <span className="tag">{regionFilter}</span>
            </div>

            <div className="area-list">
              {filteredMalaysiaAreas.map((area) => (
                <button
                  className={selectedMalaysiaArea === area.name ? "active" : ""}
                  key={area.name}
                  onClick={() => setSelectedMalaysiaArea(area.name)}
                  type="button"
                >
                  <div>
                    <strong>{area.name}</strong>
                    <p>
                      {area.region} - {area.recommendedCrop}
                    </p>
                  </div>
                  <span>{area.category}</span>
                </button>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section id="jualan" className="module-section sales-section">
        <div className="section-heading">
          <p className="eyebrow">Tempat Jualan</p>
          <h2>Pusat jualan hasil nelayan dan petani</h2>
          <p>
            Senarai lokasi contoh untuk jual terus, pickup pemborong, lelong
            harian dan kontrak bekalan. Data ini boleh diganti dengan lokasi
            sebenar FAMA, LKIM, koperasi atau pasar tani setempat.
          </p>
        </div>

        <div className="sales-toolbar">
          {(["Semua", "Nelayan", "Petani"] as const).map((category) => (
            <button
              key={category}
              className={salesCategory === category ? "active" : ""}
              onClick={() => setSalesCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>

        <div className="content-grid two-columns">
          {filteredSalesPlaces.map((place) => (
            <article className="card sales-card" key={place.name}>
              <div className="card-heading">
                <div>
                  <p className="eyebrow">{place.category}</p>
                  <h3>{place.name}</h3>
                </div>
                <span className="tag">{place.location}</span>
              </div>

              <div className="sales-map">
                <span>{place.mapLabel}</span>
              </div>

              <div className="produce-tags">
                {place.produce.map((item) => (
                  <span key={`${place.name}-${item}`}>{item}</span>
                ))}
              </div>

              <div className="sales-details">
                <Metric label="Alamat" value={place.address} />
                <Metric label="Masa operasi" value={place.operatingHours} />
                <Metric label="Telefon" value={place.contact} />
              </div>

              <p className="muted">{place.facility}</p>
              <SourceNote source={place.source} />
            </article>
          ))}
        </div>
      </section>

      <section id="nelayan" className="module-section">
        <div className="section-heading">
          <p className="eyebrow">Modul Nelayan</p>
          <h2>Cuaca laut, zon ikan dan kos operasi bot</h2>
          <p>
            Fokus MVP ialah memberi keputusan cepat: selamat turun laut atau
            tidak, ke mana arah trip, dan berapa anggaran pulangan.
          </p>
        </div>

        <div className="content-grid two-columns">
          <article className="card">
            <div className="card-heading">
              <div>
                <p className="eyebrow">Cuaca Laut</p>
                <h3>Status operasi</h3>
              </div>
              <select
                value={selectedSeaLocation}
                onChange={(event) => setSelectedSeaLocation(event.target.value)}
              >
                {seaForecasts.map((forecast) => (
                  <option key={forecast.location} value={forecast.location}>
                    {forecast.location}
                  </option>
                ))}
              </select>
            </div>

            <div className={`forecast-banner ${safetyMeta[selectedForecast.safety].className}`}>
              <span>{selectedForecast.safety}</span>
              <p>{safetyMeta[selectedForecast.safety].description}</p>
            </div>

            <div className="metric-row">
              <Metric label="Ketinggian ombak" value={`${selectedForecast.waveHeightM} m`} />
              <Metric label="Kelajuan angin" value={`${selectedForecast.windKmh} km/j`} />
              <Metric label="Potensi hujan" value={`${selectedForecast.rainChance}%`} />
            </div>

            <p className="muted">
              Dikemas kini {selectedForecast.updatedAt}. Integrasi sebenar boleh
              disambungkan kepada OpenWeather, METMalaysia atau API marin.
            </p>
            <SourceNote source={selectedForecast.source} />
          </article>

          <article className="card map-card">
            <div className="card-heading">
              <div>
                <p className="eyebrow">Heatmap Ikan</p>
                <h3>Zon potensi tinggi</h3>
              </div>
              <span className="tag">NOAA + sejarah tangkapan</span>
            </div>

            <div className="heatmap" aria-label="Peta heatmap zon ikan">
              <span className="map-label top">Pantai</span>
              <span className="map-label bottom">Laut</span>
              {fishZones.map((zone) => (
                <button
                  className="heat-pin"
                  style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
                  key={zone.name}
                  title={`${zone.name}: ${zone.probability}%`}
                >
                  {zone.probability}
                </button>
              ))}
            </div>

            <div className="zone-list">
              {fishZones.map((zone) => (
                <div className="zone-item" key={zone.name}>
                  <div>
                    <strong>{zone.name}</strong>
                    <p>
                      {zone.distanceKm} km {zone.bearing} - {zone.species}
                    </p>
                    <SourceNote source={zone.source} compact />
                  </div>
                  <span>{zone.probability}%</span>
                </div>
              ))}
            </div>
          </article>
        </div>

        <div className="content-grid two-columns">
          <article className="card">
            <div className="card-heading">
              <div>
                <p className="eyebrow">Kos Operasi</p>
                <h3>Kalkulator trip bot</h3>
              </div>
              <span className="tag">Diesel subsidi</span>
            </div>

            <div className="form-grid">
              <NumberField
                label="Jarak trip pergi balik (km)"
                value={tripDistanceKm}
                onChange={setTripDistanceKm}
              />
              <NumberField
                label="Penggunaan minyak (L/km)"
                value={fuelUsePerKm}
                onChange={setFuelUsePerKm}
                step={0.1}
              />
              <NumberField
                label="Harga diesel (RM/L)"
                value={dieselPrice}
                onChange={setDieselPrice}
                step={0.05}
              />
              <NumberField
                label="Tangkapan anggaran (kg)"
                value={expectedCatchKg}
                onChange={setExpectedCatchKg}
              />
            </div>

            <div className="profit-box">
              <Metric label="Kos minyak" value={currency.format(estimatedFuelCost)} />
              <Metric label="Hasil kasar" value={currency.format(estimatedRevenue)} />
              <Metric label="Untung kasar" value={currency.format(estimatedProfit)} />
            </div>
            <SourceNote source={tripCalculatorSource} />
          </article>

          <article className="card">
            <div className="card-heading">
              <div>
                <p className="eyebrow">Marketplace</p>
                <h3>Pembeli dan permintaan</h3>
              </div>
              <span className="tag">Kurangkan orang tengah</span>
            </div>

            <div className="lead-list">
              {marketplaceLeads.map((lead) => (
                <div className="lead-item" key={`${lead.buyer}-${lead.demand}`}>
                  <div>
                    <strong>{lead.buyer}</strong>
                    <p>
                      Perlukan {lead.demand}, jumlah {lead.volume}
                    </p>
                    <SourceNote source={lead.source} compact />
                  </div>
                  <span>{lead.offer}</span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section id="petani" className="module-section">
        <div className="section-heading">
          <p className="eyebrow">Modul Petani</p>
          <h2>Kalendar tanaman, cadangan kawasan dan amaran penyakit</h2>
          <p>
            Modul ini membantu petani memilih tanaman, menyusun kerja ladang,
            memantau risiko penyakit dan membaca isyarat harga pasaran.
          </p>
        </div>

        <div className="content-grid two-columns">
          <article className="card">
            <div className="card-heading">
              <div>
                <p className="eyebrow">Cadangan Tanaman</p>
                <h3>Ikut kawasan dan tanah</h3>
              </div>
              <select
                value={selectedArea}
                onChange={(event) => setSelectedArea(event.target.value)}
              >
                {cropRecommendations.map((crop) => (
                  <option key={crop.area} value={crop.area}>
                    {crop.area}
                  </option>
                ))}
              </select>
            </div>

            <div className="crop-highlight">
              <span>{selectedCrop.suitability}% sesuai</span>
              <h3>{selectedCrop.crop}</h3>
              <p>{selectedCrop.reason}</p>
            </div>

            <div className="metric-row">
              <Metric label="Jenis tanah" value={selectedCrop.soil} />
              <Metric label="Potensi hasil" value={selectedCrop.expectedYield} />
              <Metric label="Risiko utama" value={selectedCrop.risk} />
            </div>
            <SourceNote source={selectedCrop.source} />
          </article>

          <article className="card">
            <div className="card-heading">
              <div>
                <p className="eyebrow">Smart Farming Calendar</p>
                <h3>Jadual 4 minggu</h3>
              </div>
              <span className="tag">{selectedCrop.crop}</span>
            </div>

            <div className="timeline">
              {farmingCalendar.map((item) => (
                <div className="timeline-item" key={item.week}>
                  <span>{item.week}</span>
                  <div>
                    <strong>{item.task}</strong>
                    <p>Prioriti {item.priority}</p>
                    <SourceNote source={item.source} compact />
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>

        <div className="content-grid two-columns">
          <article className="card">
            <div className="card-heading">
              <div>
                <p className="eyebrow">Amaran Penyakit</p>
                <h3>Semakan gambar daun</h3>
              </div>
              <span className="tag">AI ready</span>
            </div>

            <label className="upload-box">
              <input
                type="file"
                accept="image/*"
                onChange={(event) =>
                  setDiseaseFileName(event.target.files?.[0]?.name ?? "")
                }
              />
              <span>Upload gambar daun</span>
              <small>
                {diseaseFileName || "Model AI sebenar boleh ditambah di Fasa 2."}
              </small>
            </label>

            <div className="advisory-box">
              <strong>Keputusan contoh</strong>
              <p>
                Risiko hawar daun sederhana untuk {selectedCrop.crop}. Kurangkan
                kelembapan berlebihan dan pantau tompok coklat pada daun muda.
              </p>
            </div>
            <SourceNote source={diseaseAdvisorySource} />
          </article>

          <article className="card">
            <div className="card-heading">
              <div>
                <p className="eyebrow">Harga Pasaran</p>
                <h3>FAMA, LKIM dan input ladang</h3>
              </div>
              <span className="tag">Trend harian</span>
            </div>

            <div className="price-list">
              {marketPrices.map((price) => (
                <div className="price-item" key={price.item}>
                  <div>
                    <strong>{price.item}</strong>
                    <p>
                      {price.category} - {price.location}
                    </p>
                    <SourceNote source={price.source} compact />
                  </div>
                  <div className="price-value">
                    <span>{currency.format(price.price)}</span>
                    <small>
                      /{price.unit} - {price.trend}
                    </small>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="module-section architecture-section">
        <div className="section-heading">
          <p className="eyebrow">Blueprint MVP</p>
          <h2>Data, integrasi dan fasa pembangunan</h2>
          <p>
            Aplikasi ini dibina dengan data simulasi dahulu. Struktur komponen
            sudah dipisahkan supaya API sebenar boleh menggantikan data mock.
          </p>
        </div>

        <div className="content-grid three-columns">
          <article className="card compact">
            <h3>Fasa 1</h3>
            <p>Cuaca, peta heatmap asas, harga pasaran dan jadual tanaman.</p>
          </article>
          <article className="card compact">
            <h3>Fasa 2</h3>
            <p>AI penyakit tanaman, ramalan ikan dan integrasi IoT lapangan.</p>
          </article>
          <article className="card compact">
            <h3>Fasa 3</h3>
            <p>Subsidi, e-wallet bantuan, dashboard kementerian dan data nasional.</p>
          </article>
        </div>

        <div className="source-grid">
          {dataSources.map((source) => (
            <div className="source-item" key={source.name}>
              <span>{source.phase}</span>
              <a href={source.url} target="_blank" rel="noreferrer">
                {source.name}
              </a>
              <p>{source.use}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="metric">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function InsightCard({
  label,
  title,
  value,
  detail,
  source,
}: {
  label: string;
  title: string;
  value: string;
  detail: string;
  source?: DataSourceRef;
}) {
  return (
    <article className="insight-card">
      <span>{label}</span>
      <h3>{title}</h3>
      <strong>{value}</strong>
      <p>{detail}</p>
      {source ? <SourceNote source={source} compact /> : null}
    </article>
  );
}

function SourceNote({
  source,
  compact = false,
}: {
  source: DataSourceRef;
  compact?: boolean;
}) {
  const sourceName = formatSourceName(source.name);

  if (compact) {
    return (
      <a
        className="source-chip"
        href={source.url}
        target="_blank"
        rel="noreferrer"
        title={source.note}
      >
        <span>Rujukan</span>
        {sourceName}
      </a>
    );
  }

  return (
    <div className="source-note">
      <div className="source-icon" aria-hidden="true">
        i
      </div>
      <div>
        <span className="source-kicker">Rujukan data</span>
        <a className="source-title" href={source.url} target="_blank" rel="noreferrer">
          {sourceName}
        </a>
        <p>{source.note}</p>
      </div>
    </div>
  );
}

function NumberField({
  label,
  value,
  onChange,
  step = 1,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  step?: number;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <input
        type="number"
        min="0"
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  );
}

export default App;
