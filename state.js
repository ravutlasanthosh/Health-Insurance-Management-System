
const S = {
    me: null,
    tab: "overview",
    mult: 1,
    q: "",
    city: "All",

    apps: [],
    customers: [],
    forCust: null,
    view: null,

    pg: "home",
    cat: "All",
    cmp: [],

    accounts: [],
    lm: "in",

    get uid() {
        return S.me && S.me.aid || "local";
    },

    db: null,
    policies: [],
    claims: [],
    shared: false,
    msg: ""
};

// Restore logged-in user
try {
    S.me = JSON.parse(
        localStorage.getItem("cs_me") || "null"
    );
} catch (error) {
    S.me = null;
}

if (S.me && !S.me.aid) {
    S.me = null;
}

// Load locally stored data
function localLoad() {
    try {
        const data = JSON.parse(
            localStorage.getItem("cs_data") || "{}"
        );

        S.policies = data.p || [];
        S.claims = data.c || [];
        S.apps = data.a || [];
        S.customers = data.u || [];
        S.accounts = data.x || [];

    } catch (error) {
        console.error("Unable to load local data", error);
    }
}

// Save data in browser
function localSave() {
    try {
        localStorage.setItem(
            "cs_data",
            JSON.stringify({
                p: S.policies,
                c: S.claims,
                a: S.apps,
                u: S.customers,
                x: S.accounts
            })
        );
    } catch (error) {
        console.error("Unable to save local data", error);
    }
}

localLoad();
