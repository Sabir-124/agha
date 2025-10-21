import { motion } from "framer-motion";

const ScrollingPart = () => {
  const Cards = [
    {
      title: "Regulatory Compliance",
      description:
        "Deep understanding of FDA, HIPAA, HITECH Acts, and CARES Act to deliver solutions that are compliant and secure.",
    },
    {
      title: "Uninterrupted Delivery",
      description:
        "100% operational processes with employees supporting from home so that the project is completed on time, meeting the highest quality standards.",
    },
    {
      title: "24*7 Client Assistance",
      description:
        "Availability of assistance as per the client time zone and post-deployment support with a dedicated project manager.",
    },
    {
      title: "Agile Development Approach",
      description:
        "Rapid project delivery with seamless communication between all stakeholders and solid documentation for training and support.",
    },
    {
      title: "Flexible Engagement Options",
      description:
        "Tailor-made engagement plans to fit every small or big need with 100% scalability of technology resources.",
    },
    {
      title: "CoE Delivery Model",
      description:
        "Center of Excellence in assorted technologies to facilitate the delivery of cutting-edge technology solutions with best practices.",
    },
  ];

  return (
    <div className="flex-1 flex flex-col gap-16 pt-10 pb-24">
      {Cards.map((card, index) => (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          key={index}
          className="py-8 border-b border-gray-200 flex gap-0 md:gap-4 text-center md:text-left flex-col md:flex-row items-center md:items-start"
        >
          <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center mb-4">
            <div className="w-2 h-2 bg-white rounded-full flex items-center justify-center"></div>
          </div>
          <div className="flex-1 mt-2">
            <h3 className="text-xl font-bold mb-3">{card.title}</h3>
            <p className="text-base leading-relaxed text-gray-600 max-w-[100%] md:max-w-[90%]">
              {card.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default ScrollingPart;
