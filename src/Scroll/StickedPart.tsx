import { motion } from "framer-motion";

const StickedPart = () => {
  return (
    <div>
      <div className="flex justify-between relative">
        <div className="self-end">
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Quantum Kurv
            <br />
            Differentiators
          </h1>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          className="ml-10 md:block hidden absolute top-[-150%] right-0"
        >
          <img
            className="md:w-[200px] lg:w-[250px]"
            src="https://quantumkurv.com/wp-content/uploads/2023/03/Shape-dots-arrow-right.svg"
            alt="image"
          />
        </motion.div>
      </div>
      <p className="text-base leading-relaxed text-gray-600 max-w-[90%] mt-5">
        If your technology is draining resources rather than optimizing them, we
        can get you back on track. A professionally managed services provider
        can give you the decisive edge to:
      </p>
    </div>
  );
};

export default StickedPart;
