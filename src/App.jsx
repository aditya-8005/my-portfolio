import { useState } from "react";
import Preloader from "./components/Preloader";
import PortfolioHome from "./components/PortfolioHome";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return isLoading ? (
    <Preloader onComplete={() => setIsLoading(false)} />
  ) : (
    <PortfolioHome />
  );
}