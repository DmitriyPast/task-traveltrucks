"use client";
import css from "./CampersList.module.css";

type CampersListProps = {
  campers: [];
};

export default function CampersList({}: CampersListProps) {
  return (
    <div className="campersList">
      {/* List */}
      <button className="btn-2" style={{ width: "145px" }}>
        load more
      </button>
    </div>
  );
}
