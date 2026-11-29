import MagneticText from "../animations/magnetic-text";

export default function ServiceSection() {
  return (
    <section className="min-h-screen py-10 text-gray-50 bg-gray-900">
      <div className="container">
        <div className=" flex justify-between">
          <h2 className=" uppercase text-xl sm:text-2xl md:text-3xl font-bold text-old-news">
            SERVICES I AM PROVIDING
          </h2>
          <div className=" flex items-center gap-3">
            <div className=" w-10 h-0.5 bg-gray-50 rounded"></div>
            <h3 className=" uppercase">
              <span className=" md:hidden">Since 2021</span>
              <MagneticText cursorText="Still 2026">Since 2021</MagneticText>
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}
