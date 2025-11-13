
import { Routes, Route } from "react-router-dom";
import DistrictListPage from "./Components/District/District";
import BokaroTourism from "./pages/BokaroTourism";

export default function ShowDistrict() {
  return (
    <>
      <Routes>
      <Route path="/districts" element={<DistrictListPage />} />
      <Route path="/bokaro" element={<BokaroTourism />} />


   
      </Routes>
    </>
  );
}
