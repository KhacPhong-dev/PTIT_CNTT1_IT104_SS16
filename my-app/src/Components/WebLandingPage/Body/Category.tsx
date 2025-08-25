
import "./Body.css";

type Service = {
  icon: string;
  title: string;
  description: string;
  highlight?: boolean;
};

type CategoryProps = {
  heading: string;
  subHeading?: string;
  services: Service[];
};

function Category({ heading, subHeading, services }: CategoryProps) {
  return (
    <div className="category">
      {subHeading && <p className="category-sub">{subHeading}</p>}
      <h2 className="category-heading">{heading}</h2>

      <div className="category-list">
        {services.map((s, index) => (
          <div
            key={index}
            className={`category-item ${s.highlight ? "highlight" : ""}`}
          >
            <div className="icon">
              <img src={s.icon} alt={s.title} />
            </div>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Category;
