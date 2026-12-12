import css from "./SearchFilters.module.css";

export default function SearchFilters() {
  const filters = {
    forms: ["alcove", "panel_van", "integrated", "semi_integrated"],
    transmissions: ["automatic", "manual"],
    engines: ["diesel", "petrol", "hybrid", "electric"],
  };
  const dispName = ["Vehicle", "Transmission", "Engine"];
  const keys = Object.keys(filters);
  const values = Object.values(filters);
  // console.log(filters);
  // console.log(keys);
  // console.log(values);
  return (
    <>
      {/* SearchFilters */}
      <div className={css.filters}>
        {/* <section> */}
        <div className={css.locationContainer}>
          <p className={css.locLabel}>Location</p>
          <div className={`input ${css.inputContainer}`}>
            <svg className={css.mapSvg}>
              <use height={20} width={20} href="/sprite.svg#location"></use>
            </svg>
            <input
              id="location"
              placeholder="City"
              className={`input ${css.locInput}`}
            />
          </div>
        </div>
        {/* </section> */}
        {/* <section> */}
        <p className={css.filtersLabel}>Filters</p>

        <ul className={css.filterList}>
          {keys.map((param, i) => {
            console.log(param, i);
            return (
              <li key={param} className={css.filterCateg}>
                {/* <div className={css.filterOption}> */}
                <h3
                  className={css.fOptionName}
                >{`${dispName[i] ? `${dispName[i]} type` : param} `}</h3>
                <ul className={css.fItemList}>
                  {values[i].map((value, i) => {
                    // console.log(value, i);
                    const vs = value.split("_");
                    // console.log(vs[vs.length - 1]);
                    // value = vs[vs.length-1];
                    // const vstr = value;
                    // vstr[0] = vstr[0].toUpperCase();
                    return (
                      <li key={value} className={css.filterItem}>
                        <input
                          id={value}
                          name={param}
                          type="radio"
                          className={`${css.fItemInput} visually-hidden`}
                        />
                        <label
                          htmlFor={value}
                          className={`btn-2 ${css.fItemLabel}`}
                        >
                          <svg width={24} height={24}>
                            <use
                              href={`/sprite.svg#${param == "transmissions" ? param : value == "diesel" ? "petrol" : vs[vs.length - 1]}`}
                            ></use>
                          </svg>
                          {/* <svg width={24} height={24}>
                              <use href="../../public/sprite.svg#alcove"></use>
                            </svg> */}
                          <p className={`${css.fItemText}`}>
                            {value.slice(0, 1).toUpperCase() +
                              value.slice(1).replaceAll("_", " ")}
                            {/* {vstr} */}
                          </p>
                        </label>
                      </li>
                    );
                  })}
                </ul>
                {/* </div> */}
              </li>
            );
          })}
        </ul>
        <button className={`button ${css.searchBtn}`}>Search</button>
        {/* 
          <ul className={css.filterList}>
            <li className={css.filterItem}>
              <div className={css.filterOption}>
                <h3>Vehicle type</h3>
              </div>
            </li>
            <li className={css.filterItem}>
              <div className={css.filterOption}>
                <h3>Engine type</h3>
              </div>
            </li>
            <li className={css.filterItem}>
              <div className={css.filterOption}>
                <h3>Transmission type</h3>
                <ul className={css.optionList}>
                  <li className={css.optionItem}>
                    <input
                      id={filters.transmissions[0]}
                      name={keys[0]}
                      type="radio"
                    />
                    <label htmlFor={filters.transmissions[0]}>
                      {filters.transmissions[0]}
                    </label>
                  </li>
                  <li className={css.optionItem}>
                    <input
                      id={filters.transmissions[1]}
                      name={keys[1]}
                      type="radio"
                    />
                    <label htmlFor={filters.transmissions[1]}>
                      {filters.transmissions[1]}
                    </label>
                  </li>
                </ul>
              </div>
            </li>
          </ul> */}
        {/* </section> */}
      </div>
    </>
  );
}
