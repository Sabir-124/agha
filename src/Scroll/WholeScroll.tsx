import ScrollingPart from "./ScrollingPart";
import StickedPart from "./StickedPart";

const WholeScroll = () => {
  return (
    <div>
      <div className="flex flex-col m-auto pt-60 max-w-[1350px]">
        <div className="flex flex-col md:flex-row mx-auto px-10 py-16 gap-8 md:gap-20 relative">
          <div className="hidden md:block flex-1/8 sticky top-1/2 -translate-y-1/4 self-baseline h-fit">
            <StickedPart />
          </div>
          <div className="block md:hidden">
            <StickedPart />
          </div>
          <ScrollingPart />
        </div>
      </div>
    </div>
  );
};

export default WholeScroll;
