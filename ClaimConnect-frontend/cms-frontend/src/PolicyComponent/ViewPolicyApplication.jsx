import { useState, useEffect } from "react";
import axios from "axios";
import React from "react";
import { useNavigate } from "react-router-dom";

const ViewPolicyApplication = () => {
  let navigate = useNavigate();
  const customer = JSON.parse(sessionStorage.getItem("active-customer"));

  const [applications, setApplications] = useState([]);
  const [claims, setClaims] = useState([]);
  const admin_jwtToken = sessionStorage.getItem("admin-jwtToken");

  useEffect(() => {
    const getApplication = async () => {
      const application = await retrieveApplication();
      if (application) {
        setApplications(application.applications);
      }
    };

    const getClaims = async () => {
      try {
        const response = await axios.get(
          "http://localhost:9000/api/claim/fetch/customer-wise?customerId=" +
            customer.id
        );
        if (response.data && response.data.claims) {
          setClaims(response.data.claims);
        }
      } catch (error) {
        console.error("Error fetching claims:", error);
      }
    };

    getApplication();
    getClaims();
  }, []);

  const retrieveApplication = async () => {
    const response = await axios.get(
      "http://localhost:9000/api/policy/application/fetch/customer-wise?customerId=" +
        customer.id,
      {
        headers: {
          //   Authorization: "Bearer " + admin_jwtToken, // Replace with your actual JWT token
        },
      }
    );
    console.log(response.data);
    return response.data;
  };

  const formatDateFromEpoch = (epochTime) => {
    const date = new Date(Number(epochTime));
    const formattedDate = date.toLocaleString(); // Adjust the format as needed

    return formattedDate;
  };

  // Get the claim status for a policy application
  // Returns: null (no claim), "Open", "Closed", "Rejected", etc.
  const getClaimForApplication = (applicationId) => {
    const matchingClaims = claims.filter(
      (c) =>
        c.claim &&
        c.claim.policyApplicationId === applicationId
    );
    if (matchingClaims.length === 0) return null;
    // Return the latest claim
    return matchingClaims[matchingClaims.length - 1].claim;
  };

  const claimPolicy = (application) => {
    navigate("/customer/policy/claim", { state: application });
  };

  return (
    <div className="mt-3">
      <div
        className="card form-card ms-2 me-2 mb-5 custom-bg"
        style={{
          height: "45rem",
        }}
      >
        <div
          className="card-header custom-bg-text text-center bg-color"
          style={{
            borderRadius: "1em",
            height: "50px",
          }}
        >
          <h2>All Policies</h2>
        </div>
        <div
          className="card-body"
          style={{
            overflowY: "auto",
          }}
        >
          <div className="table-responsive">
            <table className="table table-hover text-center stylish-table">
              <thead className="stylish-thead">
                <tr>
                  <th scope="col">Policy Name</th>
                  <th scope="col">Policy Id</th>
                  <th scope="col">Application Date</th>
                  <th scope="col">Start Date</th>
                  <th scope="col">End Date</th>
                  <th scope="col">Status</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((application) => {
                  return (
                    <tr className="stylish-table-row">
                      <td>
                        <b>{application.policy.name}</b>
                      </td>
                      <td>
                        <b>{application.policy.policyId}</b>
                      </td>
                      <td>
                        <b>
                          {formatDateFromEpoch(application.applicationDate)}
                        </b>
                      </td>
                      <td>
                        <b>
                          {!application.startDate
                            ? "Approval Pending"
                            : application.startDate}
                        </b>
                      </td>
                      <td>
                        <b>
                          {!application.endDate
                            ? "Approval Pending"
                            : application.endDate}
                        </b>
                      </td>
                      <td>
                        <b>{application.status}</b>
                      </td>
                      <td>
                        <b>
                          {(() => {
                            if (application.status === "Approved") {
                              const claim = getClaimForApplication(application.id);
                              
                              if (claim) {
                                // Claim exists - check its status
                                const isAccepted =
                                  claim.customerClaimResponse === "Accept" ||
                                  (claim.claimStatus === "Closed" &&
                                    claim.customerClaimResponse !== "Withdraw" &&
                                    claim.actionStatus !== "Rejected");
                                
                                const isOpen =
                                  claim.claimStatus === "Open" &&
                                  claim.customerClaimResponse !== "Withdraw";
                                
                                if (isAccepted) {
                                  return (
                                    <span
                                      className="badge"
                                      style={{
                                        background: "#dcfce7",
                                        color: "#166534",
                                        padding: "0.4rem 0.75rem",
                                        borderRadius: "0.5rem",
                                        fontWeight: 600,
                                      }}
                                    >
                                      Claimed ✓
                                    </span>
                                  );
                                }
                                
                                if (isOpen) {
                                  return (
                                    <span
                                      className="badge"
                                      style={{
                                        background: "#fef3c7",
                                        color: "#92400e",
                                        padding: "0.4rem 0.75rem",
                                        borderRadius: "0.5rem",
                                        fontWeight: 600,
                                      }}
                                    >
                                      Claim Pending
                                    </span>
                                  );
                                }
                                
                                // Rejected or withdrawn - allow re-claim
                              }
                              
                              // No claim or rejected/withdrawn - show Claim button
                              return (
                                <button
                                  onClick={() => claimPolicy(application)}
                                  className="btn btn-sm bg-color custom-bg-text"
                                >
                                  <b> Claim</b>
                                </button>
                              );
                            }
                          })()}
                        </b>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewPolicyApplication;
