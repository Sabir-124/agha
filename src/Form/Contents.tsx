import { Check } from "lucide-react";

const Contents = () => {
  const benefits1 = [
    { text: "Business-oriented" },
    { text: "Results-driven" },
    { text: "One Stop Solution" },
  ];
  const benefits2 = [
    { text: "Problem-solving" },
    { text: "Competent" },
    { text: "Transparent" },
  ];

  const HappensNext = [
    { text1: "We Schedule a call at ", text2: " your convenience" },
    { text1: "We do a discovery ", text2: " and consulting Meeting" },
    { text1: "Prepare a proposal ", text2: "" },
  ];

  return (
    <div className="bg-gradient-to-tr from-[#E8E5EF] to-[#AFC6E5] text-gray-900 p-8 px-6 lg:rounded-b-lg md:pb-45">
      <div className="max-w-[100%] md:max-w-[50%] space-y-14">
        <p className="text-xl md:max-w-[70%]">
          Happy to Take questions you may have and help you determine which of
          our services best fit your needs.
        </p>

        <div>
          <h2 className="text-xl font-bold mb-5">Your benefits:</h2>
          <div className="flex gap-7 sm:flex-row column">
            <div className="flex flex-col gap-3">
              {benefits1.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-base">{benefit.text}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              {benefits2.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-base">{benefit.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="">
          <h2 className="text-xl font-bold mb-5">What happens next?</h2>
          <div className="flex flex-col lg:flex-row gap-5 lg:gap-2">
            {HappensNext.map((happens, index) => (
              <div className="flex-1 flex items-center gap-4">
                <div className="flex-shrink-0 flex items-center justify-center font-bold text-2xl">
                  {index + 1}
                </div>
                <div className="flex lg:flex-col gap-1">
                  <p>{happens.text1}</p>
                  <p>{happens.text2}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contents;
