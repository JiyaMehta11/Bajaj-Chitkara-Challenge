import HierarchyCard from "./HierarchyCard";

function ResponseCard({ data }) {
  return (
    <div className="response-section">
      <div className="grid">
        {/* User Info */}
        <div className="info-card">
          <h3>👤 User Information</h3>

          <p>
            <strong>User ID:</strong>
            <br />
            {data.user_id}
          </p>

          <br />

          <p>
            <strong>Email:</strong>
            <br />
            {data.email_id}
          </p>

          <br />

          <p>
            <strong>Roll Number:</strong>
            <br />
            {data.college_roll_number}
          </p>
        </div>

        {/* Summary */}
        <div className="info-card">
          <h3>📊 Summary</h3>

          <p>
            <strong>Total Trees:</strong>{" "}
            {data.summary.total_trees}
          </p>

          <br />

          <p>
            <strong>Total Cycles:</strong>{" "}
            {data.summary.total_cycles}
          </p>

          <br />

          <p>
            <strong>Largest Tree Root:</strong>{" "}
            {data.summary.largest_tree_root || "N/A"}
          </p>
        </div>

        {/* Invalid Entries */}
        <div className="info-card">
          <h3>❌ Invalid Entries</h3>

          {data.invalid_entries.length === 0 ? (
            <p className="empty-message">
              No Invalid Entries
            </p>
          ) : (
            <ul className="list-box">
              {data.invalid_entries.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          )}
        </div>

        {/* Duplicate Edges */}
        <div className="info-card">
          <h3>🔁 Duplicate Edges</h3>

          {data.duplicate_edges.length === 0 ? (
            <p className="empty-message">
              No Duplicate Edges
            </p>
          ) : (
            <ul className="list-box">
              {data.duplicate_edges.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <h2 className="section-title">
        🌳 Hierarchies
      </h2>
<br></br>
      {data.hierarchies.map((item, index) => (
        <HierarchyCard
          key={index}
          hierarchy={item}
        />
      ))}
    </div>
  );
}

export default ResponseCard;