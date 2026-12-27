import { ServicesList } from "@/components/ServicesList";
import { ServicesRail } from "@/components/ServicesRail";

export function ServicesStack() {
  return (
    <section
      id="servicios"
      aria-labelledby="services-heading"
      className="services heytrama-visual-scope"
    >
      <div className="services-header">
        <h2 id="services-heading" className="font-heading">
          ¿Qué necesitás resolver?
        </h2>
        <p className="nav-wide:hidden">Deslizá hasta encontrar tu caso.</p>
        <p className="hidden nav-wide:block">
          Elegí lo que más se parece a tu caso.
        </p>
      </div>

      <div className="hidden nav-wide:block">
        <ServicesList />
      </div>
      <div className="nav-wide:hidden">
        <ServicesRail />
      </div>
    </section>
  );
}
