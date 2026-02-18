import { Link } from "react-router-dom";

const PolicyCard = (policy) => {
  return (
    <div className="col">
      <Link
        to={`/policy/${policy.item.id}/detail`}
        className="card car-card h-100"
        style={{ textDecoration: "none" }}
      >
        <div className="card-body">
          <h5 className="policy-card-name">
            🛡️ {policy.item.name}
          </h5>
          <p className="policy-card-detail">
            {policy.item.description}
          </p>
          <p className="policy-card-detail">
            Plan: <strong>{policy.item.plan}</strong>
          </p>
          <p className="policy-card-amount">
            ₹ {policy.item.premiumAmount}
            <span style={{ fontSize: "0.8rem", color: "#64748b", fontWeight: 400 }}>
              {" "}/ {policy.item.plan === "Monthly" ? "month" : policy.item.plan === "Yearly" ? "year" : "quarter"}
            </span>
          </p>
        </div>
      </Link>
    </div>
  );
};

export default PolicyCard;
