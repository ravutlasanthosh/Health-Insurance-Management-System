
async function hash(password, salt) {
    const bytes = await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(salt + password)
    );

    return [...new Uint8Array(bytes)]
        .map(b => b.toString(16).padStart(2, "0"))
        .join("");
}
function login() {
    loginOld();

    const up = S.lm === "up";
    const cu = S.lm === "cust";
    const f = $("#lf");

    f.innerHTML = `
        <h2>
            ${up ? "Create staff account" :
              cu ? "Customer sign in" : "Sign in"}
        </h2>

        <p>
            ${up
                ? "Agents, officers and administrators register once, then sign in."
                : cu
                ? "Use the Customer ID and mobile number your agent gave you."
                : "Use your email and password."}
        </p>

        ${
            cu
            ? `
                <label>Customer ID</label>
                <input id="lc" placeholder="CUST-1001" required>

                <label>Registered mobile number</label>
                <input id="lm" maxlength="10" required>
            `
            : `
                ${
                    up
                    ? `
                        <label>Full name</label>
                        <input id="nm" required>

                        <label>I am a</label>
                        <select id="rl">
                            ${
                                Object.entries(ROLES)
                                .filter(k => k[0] !== "policyholder")
                                .map(([k, v]) =>
                                    `<option value="${k}">${v}</option>`
                                ).join("")
                            }
                        </select>
                    `
                    : ""
                }

                <label>Email</label>
                <input id="em" type="email" required>

                <label>Password</label>
                <input id="pw" type="password" minlength="8" required>

                ${
                    up
                    ? `
                        <label>Confirm password</label>
                        <input id="pw2" type="password" required>
                    `
                    : ""
                }
            `
        }

        <div id="lerr" class="err"></div>

        <button class="btn" style="width:100%">
            ${up ? "Create account" : "Sign in"}
        </button>

        <div class="note">
            <a href="#" data-m="in">Staff sign in</a> ·
            <a href="#" data-m="up">Register staff</a> ·
            <a href="#" data-m="cust">I am a customer</a>
        </div>

        <div class="note">
            Prototype security: passwords are salted and hashed in the browser.
            The production system uses Flask, Werkzeug hashing and JWT.
        </div>
    `;

    f.querySelectorAll("[data-m]").forEach(a => {
        a.onclick = e => {
            e.preventDefault();
            S.lm = a.dataset.m;
            login();
        };
    });

    f.onsubmit = async e => {
        e.preventDefault();

        const er = m => {
            $("#lerr").textContent = m;
        };

        const v = id => $("#" + id).value.trim();

        let me;

        // Customer login
        if (cu) {
            const c = S.customers.find(x =>
                x.cid === v("lc").toUpperCase() &&
                x.mob === v("lm")
            );

            if (!c) {
                return er(
                    "No customer found with that ID and mobile number. Please ask your agent to check."
                );
            }

            me = {
                name: c.name,
                email: c.em || "",
                role: "policyholder",
                cid: c.id,
                cno: c.cid,
                aid: "cust:" + c.id
            };
        }

        // Staff login
        else {
            const em = v("em").toLowerCase();

            const ac = S.accounts.find(x => x.email === em);

            // Staff registration
            if (up) {
                if (ac) {
                    return er("An account with this email already exists.");
                }

                if ($("#pw").value !== $("#pw2").value) {
                    return er("Passwords do not match.");
                }

                const salt = Math.random().toString(36).slice(2);

                const h = await hash($("#pw").value, salt);

                await put("accounts", {
                    name: v("nm"),
                    email: em,
                    role: $("#rl").value,
                    salt,
                    hash: h,
                    on: new Date().toLocaleString("en-IN")
                });

                S.lm = "in";
                login();

                $("#lerr").textContent =
                    "Account created. Please sign in.";

                return;
            }

            // Verify staff password
            if (
                !ac ||
                await hash($("#pw").value, ac.salt) !== ac.hash
            ) {
                return er(
                    "Incorrect email or password. If you have not registered yet, choose Register staff."
                );
            }

            me = {
                name: ac.name,
                email: ac.email,
                role: ac.role,
                aid: ac.id
            };
        }

        // Save login session
        S.me = me;

        try {
            localStorage.setItem("cs_me", JSON.stringify(me));
        } catch (e) {}

        S.tab = me.role === "agent" ? "customers" : "overview";

        render();
    };
}


// Original login screen
function loginOld() {
    $("#root").innerHTML = `
        <div class="login">

            <section class="brand">

                <div>
                    <button class="btn ghost sm"
                            id="bk"
                            style="margin-bottom:18px;color:#fff">
                        ← Back to website
                    </button>

                    <div class="logo">
                        <i>+</i>CareShield
                    </div>
                </div>

                <div>
                    <svg class="ecg"
                         viewBox="0 0 600 90"
                         preserveAspectRatio="none">

                        <path d="M0 50 H170 L195 50 L215 12 L245 82 L270 30 L290 50 H600"/>
                    </svg>

                    <h1>
                        Care that settles claims as fast as it heals.
                    </h1>

                    <p>
                        One secure workspace for policies, premiums,
                        cashless pre-authorisation and claim payouts,
                        built for every person in the insurance chain.
                    </p>
                </div>

                <div class="stats">
                    <div>
                        <b>2 sec</b>
                        <span>claim calculations</span>
                    </div>

                    <div>
                        <b>6 roles</b>
                        <span>one portal</span>
                    </div>

                    <div>
                        <b>24/7</b>
                        <span>cloud access</span>
                    </div>
                </div>

            </section>

            <section class="formside">

                <form class="formcard" id="lf">

                    <h2>Welcome back</h2>

                    <p>
                        Sign in to your CareShield workspace.
                    </p>

                    <label>Full name</label>
                    <input id="nm" required placeholder="Ravi Kumar">

                    <label>Email</label>
                    <input id="em" type="email" required
                           placeholder="you@example.com">

                    <label>I am a</label>
                    <select id="rl">
                        ${
                            Object.entries(ROLES)
                            .map(([k, v]) =>
                                `<option value="${k}">${v}</option>`
                            ).join("")
                        }
                    </select>

                    <label>
                        Customer ID (only if your agent registered you)
                    </label>
                    <input id="lc" placeholder="CUST-1001">

                    <label>
                        Registered mobile number (with Customer ID)
                    </label>
                    <input id="lm" maxlength="10">

                    <div id="lerr" class="err"></div>

                    <button class="btn" style="width:100%">
                        Enter portal
                    </button>

                    <div class="note">
                        Prototype: roles are self-selected.
                        Production uses JWT login with server-side role checks.
                    </div>

                </form>

            </section>
        </div>
    `;

    $("#bk").onclick = () => {
        S.pg = "home";
        render();
    };

    $("#lf").onsubmit = e => {
        e.preventDefault();

        let me = {
            name: $("#nm").value.trim(),
            email: $("#em").value.trim(),
            role: $("#rl").value
        };

        const ci = $("#lc").value.trim().toUpperCase();

        if (ci) {
            const c = S.customers.find(x =>
                x.cid === ci &&
                x.mob === $("#lm").value.trim()
            );

            if (!c) {
                $("#lerr").textContent =
                    "No customer found with that ID and mobile number. Please ask your agent to check.";

                return;
            }

            me.cid = c.id;
            me.cno = c.cid;
            me.name = c.name;
            me.role = "policyholder";
        }

        S.me = me;

        try {
            localStorage.setItem(
                "cs_me",
                JSON.stringify(S.me)
            );
        } catch (e) {}

        S.tab = "overview";

        render();
    };
}


// Calculate claim payout
function payout(c) {
    const p = S.policies.find(x => x.id === c.pid);

    if (!p) {
        return 0;
    }

    return Math.min(
        p.sum,
        Math.max(0, c.amt - p.ded) * (1 - p.cp)
    );
}
