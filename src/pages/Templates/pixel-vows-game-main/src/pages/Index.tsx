import { useState } from "react";
import EncounterScreen from "@/components/EncounterScreen";
import WeddingDetails from "@/components/WeddingDetails";

const Index = () => {
  const [started, setStarted] = useState(false);

  if (!started) {
    return <EncounterScreen onComplete={() => setStarted(true)} />;
  }

  return <WeddingDetails />;
};

export default Index;
