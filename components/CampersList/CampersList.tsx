// "use client";
import axios from "axios";
import css from "./CampersList.module.css";

type CampersListProps = {
  campers: [];
};

export default async function CampersList({}: CampersListProps) {
  const campers = (await axios.get("https://campers-api.goit.study/campers"))
    .data;
  console.log(campers);
  return (
    <div className="campersList">
      {/* List */}
      <button className="btn-2">Load more</button>
    </div>
  );
}
