function HierarchyCard({ hierarchy }) {
  return (
    <div className="hierarchy-card">
      <h3>
        🌱 Root: {hierarchy.root}
      </h3>

      {hierarchy.has_cycle ? (
        <div className="cycle-box">
          ⚠️ Cycle Detected
        </div>
      ) : (
        <>
          <p>
            <strong>Depth:</strong>{" "}
            {hierarchy.depth}
          </p>

          <div className="json-container">
            <pre>
              {JSON.stringify(
                hierarchy.tree,
                null,
                2
              )}
            </pre>
          </div>
        </>
      )}
    </div>
  );
}

export default HierarchyCard;