
function claimsTable(a, act) {
    if (!a.length) {
        return `
            <div class="card empty">
                No claims to show.
            </div>
        `;
    }

    const r = S.me.role;

    return `
        <div class="card wrap">
            <table>

                <tr>
                    <th>Claim</th>
                    <th>Patient</th>
                    <th>Hospital</th>
                    <th>Type</th>
                    <th>Bill</th>
                    <th>Payout</th>
                    <th>Status</th>
                    ${act ? "<th></th>" : ""}
                </tr>

                ${a.map(c => `
                    <tr>
                        <td>${esc(c.id.toUpperCase())}</td>

                        <td>${esc(c.holder)}</td>

                        <td>
                            ${esc(c.hosp)}<br>

                            <small style="color:var(--mut)">
                                ${esc(c.dx || "")}
                                ${esc(c.adm || "")}
                                ${c.dis ? " to " + esc(c.dis) : ""}
                            </small>
                        </td>

                        <td>${esc(c.type)}</td>
                        <td>${inr(c.amt)}</td>

                        <td>
                            ${c.pay != null ? inr(c.pay) : "–"}
                        </td>

                        <td>
                            <span class="pill ${c.st}">
                                ${c.st}
                            </span>
                        </td>

                        ${
                            act
                            ? `
                                <td>
                                    ${
                                        (r === "claims" || r === "admin") &&
                                        c.st === "Pending"
                                        ? `
                                            <button class="btn sm ok"
                                                    data-act="Approved"
                                                    data-id="${c.id}">
                                                Approve
                                            </button>

                                            <button class="btn sm bad"
                                                    data-act="Rejected"
                                                    data-id="${c.id}">
                                                Reject
                                            </button>
                                        `
                                        : (r === "finance" || r === "admin") &&
                                          c.st === "Approved"
                                        ? `
                                            <button class="btn sm"
                                                    data-act="Paid"
                                                    data-id="${c.id}">
                                                Mark paid
                                            </button>
                                        `
                                        : ""
                                    }
                                </td>
                            `
                            : ""
                        }
                    </tr>
                `).join("")}

            </table>
        </div>
    `;
}
