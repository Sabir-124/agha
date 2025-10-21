import Header from "./Header";
import FormSection from "./FormSection";
import Contents from "./Contents";

export default function WholeForm() {
  return (
    <div className="w-[82rem] max-w-[100%] m-auto my-20 shadow rounded-lg relative">
      <Header />
      <Contents />
      <div className="absolute top-20 right-7 max-w-[45%] hidden md:block">
        <FormSection />
      </div>
      <div className="md:hidden">
        <FormSection />
      </div>
    </div>
  );
}
