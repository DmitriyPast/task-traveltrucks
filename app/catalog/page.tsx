import CampersList from "@/components/CampersList/CampersList";
import SearchFilters from "@/components/SearchFilters/SearchFilters";

export default function CampersPage() {
  return (
    <>
      {/* Campers */}
      <section>
        <h1 className="visually-hidden">section name</h1>
        <div
          className="container"
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "64px",
          }}
        >
          {/* Penis Prager from Fartside Shat*/}
          {/* <div className="campersPage"> */}
          {/* Filter */}
          <SearchFilters />
          <CampersList />
          {/* message */}
        </div>
        {/* </div> */}
      </section>
    </>
  );
}
