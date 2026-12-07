
function appsView(r) {
    const A = (
        r === "policyholder" ? mine(S.apps) : S.apps
    ).slice().reverse();

    const act = a =>
        r === "admin" &&
        ["Submitted", "Under Review"].includes(a.st)
        ? `
            <button class="btn sm ok"
                    data-uw="Approved"
                    data-id="${a.id}">
                Approve
            </button>

            <button class="btn sm bad"
                    data-uw="Rejected"
                    data-id="${a.id}">
                Reject
            </button>
        `
        : (
            (r === "policyholder" || r === "agent") &&
            a.st === "Approved"
        )
        ? `
            <button class="btn sm coral" data-pay="${a.id}">
                Pay ${inr(a.prem)} (test)
            </button>
        `
        : "";

    return A.length
        ? `
            <div class="card wrap">
                <table>
                    <tr>
                        <th>Application</th>
                        <th>Applicant</th>
                        <th>Plan</th>
                        <th>Premium</th>
                        <th>Status</th>
                        <th>Underwriter remarks</th>
                        <th></th>
                    </tr>

                    ${A.map(a => `
                        <tr>
                            <td>${esc(a.id.toUpperCase())}</td>
                            <td>${esc(a.holder)}</td>
                            <td>${esc(a.plan)}</td>
                            <td>${inr(a.prem)}</td>

                            <td>
                                <span class="pill ${
                                    a.st === "Approved" ||
                                    a.st === "Policy Issued"
                                    ? "Approved"
                                    : a.st === "Rejected"
                                    ? "Rejected"
                                    : "Pending"
                                }">
                                    ${a.st}
                                </span>
                            </td>

                            <td>${esc(a.rem)}</td>
                            <td>${act(a)}</td>
                        </tr>
                    `).join("")}
                </table>
            </div>
        `
        : `
            <div class="card empty">
                No applications yet. Choose a plan and apply.
            </div>
        `;
}
