import FarmateApp from "@/components/FarmateApp";
import { crops, defaultCrop } from "@/data/crops";

export default function Page() {
  return <FarmateApp crops={crops} initialCropId={defaultCrop.id} />;
}
