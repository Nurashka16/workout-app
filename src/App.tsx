
import GuaranteeFooter from "./common/components/GuaranteeFooter";
import PricingSection from "./common/components/PricingSection";
import TimerPromotion from "./common/components/TimerPromotion";

export default function App() {
  return (
    <div className="bg-[#232829] min-h-screen flex flex-col items-center w-full">
      <TimerPromotion />
      <PricingSection />
      <GuaranteeFooter />
    </div>
  );
}