
import { Routes, Route } from "react-router-dom";
import ExploreMenu from "./ExploreMenu";
import AdventureTourismBanner from "./AdventureTourismBanner";
import Eco from "./pages/Eco-Tourism/Eco";
import Dams from "./pages/Dams-Lakes/Dams";
import Religious from "./pages/Religious-Tourism/Religious";
import Spiritual from "./pages/Spritual-Tourism/Spritual";
import Museum from "./pages/Museum-other/Museum";

export default function PageLayout() {
  return (
    <>
      <Routes>
        <Route path="/" element={<ExploreMenu />} />
        <Route path="/adventure-tourism" element={<AdventureTourismBanner />} />
        <Route path="/eco-tourism" element={<Eco/>} />
        <Route path="/ Heritage-Tourism" element={<Heritage/>} />
        <Route path="/Dams-Lakes" element={<Dams/>} />
        <Route path="/Dams-Lakes" element={<Religious/>} />
        <Route path="/Dams-Lakes" element={<Spiritual/>} />
        <Route path="/Dams-Lakes" element={<Museum/>} />
        <Route path="/Dams-Lakes" element={<Arts/>} />
        <Route path="/Dams-Lakes" element={<Rural/>} />

      </Routes>
    </>
  );
}
