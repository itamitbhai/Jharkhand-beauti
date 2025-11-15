
import { Routes, Route } from "react-router-dom";
import DistrictListPage from "./Components/District/District";
import BokaroTourism from "./pages/BokaroTourism";
import KodermaTourismPage from "./District/Koderma-Tourism/Koderma";

export default function ShowDistrict() {
  return (
    <>
      <Routes>
      <Route path="/districts" element={<DistrictListPage />} />
      <Route path="/bokaro" element={<BokaroTourism />} />
      <Route path ="/koderma" element={<KodermaTourismPage/>}/>


   
      </Routes>
    </>
  );
}
