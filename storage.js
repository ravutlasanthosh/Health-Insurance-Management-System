
async function connect() {
    try {
        const u = await claude.use("user");

        if (u) {
            S.vid = await u.id();
        }

        const t = setTimeout(() => {}, 10000);
        const db = await claude.use("db");
        clearTimeout(t);

        if (db) {
            S.db = db;
            S.shared = true;

            db.collection("policies").onSnapshot(
                s => {
                    S.policies = s.docs.map(d => ({
                        id: d.id,
                        ...d.data()
                    }));
                    render();
                },
                () => {}
            );

            db.collection("claims").onSnapshot(
                s => {
                    S.claims = s.docs.map(d => ({
                        id: d.id,
                        ...d.data()
                    }));
                    render();
                },
                () => {}
            );

            db.collection("apps").onSnapshot(
                s => {
                    S.apps = s.docs.map(d => ({
                        id: d.id,
                        ...d.data()
                    }));
                    render();
                },
                () => {}
            );

            db.collection("customers").onSnapshot(
                s => {
                    S.customers = s.docs.map(d => ({
                        id: d.id,
                        ...d.data()
                    }));
                    render();
                },
                () => {}
            );

            db.collection("accounts").onSnapshot(
                s => {
                    S.accounts = s.docs.map(d => ({
                        id: d.id,
                        ...d.data()
                    }));
                    render();
                },
                () => {}
            });
        }

    } catch (e) {
        console.log("Cloud database unavailable. Using local storage.");
    }

    render();
}

// Insert or update data
async function put(col, obj) {
    const id = obj.id || col[0] + Date.now().toString(36);
    obj.id = id;

    if (S.db) {
        try {
            await S.db.collection(col).doc(id).set(obj);
            return;
        } catch (e) {
            console.log("Cloud save failed. Using local storage.");
        }
    }

    const a = S[col];
    const i = a.findIndex(x => x.id === id);

    if (i < 0) {
        a.push(obj);
    } else {
        a[i] = obj;
    }

    localSave();
    render();
}

// Filter records for the logged-in policyholder
const mine = a =>
    S.me.role === "policyholder"
        ? a.filter(x =>
            x.uid === S.uid ||
            (S.me.cid && x.uid === "cust:" + S.me.cid)
          )
        : a;
