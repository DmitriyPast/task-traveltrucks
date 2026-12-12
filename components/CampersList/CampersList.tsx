// "use client";
import axios from "axios";
import css from "./CampersList.module.css";

type CampersListProps = {
  campers: [];
};

export default async function CampersList({}: CampersListProps) {
  const campers: [] = (
    await axios.get("https://campers-api.goit.study/campers")
  ).data.campers;
  console.log(campers);
  return (
    <div className="campersList">
      <ul className={css.campersList}>
        {campers.map((camper, i) => {
          console.log(camper, i);
          return (
            <li key={camper.id} className={css.camperItem}>
              {/* {camper.name} */}
              <img
                className={css.camperImg}
                src={camper.coverImage}
                alt={camper.name}
                height={320}
                width={292}
              />
              <div className={css.camperInfo}>
                <h2 className={css.camperName}>{camper.name}</h2>
              </div>
            </li>
          );
        })}
      </ul>
      {/* List */}
      <button className="btn-2">Load more</button>
    </div>
  );
}
