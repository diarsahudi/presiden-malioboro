import timeline from "../data/timeline.js";

export default function Timeline() {

  return (
    <section className="timeline-section" id="timeline">

      <h2>Perjalanan Umbu</h2>

      <div className="timeline-container">

        {timeline.map((item, index) => (

          <div className="timeline-item" key={index}>

            <div className="timeline-dot"></div>

            <div className="timeline-content">

              <span>{item.tahun}</span>

              <h3>{item.judul}</h3>

              <p>{item.isi}</p>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}