
import { auth, db } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import {
  addDoc,
  collection,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const $ = id => document.getElementById(id);

const authPanel = $("auth-panel");
const appPanel = $("app-panel");

let unsubscribe = null;

function message(id, text) {
  $(id).textContent = text;
}

$("auth-form").addEventListener("submit", async e => {
  e.preventDefault();

  try {
    await signInWithEmailAndPassword(
      auth,
      $("email").value.trim(),
      $("password").value
    );
    message("auth-message", "Signed in successfully!");
  } catch (error) {
    message("auth-message", error.message);
  }
});

$("signup-btn").addEventListener("click", async () => {
  try {
    await createUserWithEmailAndPassword(
      auth,
      $("email").value.trim(),
      $("password").value
    );
    message("auth-message", "Account created!");
  } catch (error) {
    message("auth-message", error.message);
  }
});

$("report-form").addEventListener("submit", async e => {
  e.preventDefault();

  if (!auth.currentUser) return;

  try {
    await addDoc(collection(db, "waterReports"), {
      sourceName: $("source-name").value.trim(),
      location: $("source-location").value.trim(),
      observation: $("observation").value,
      details: $("details").value.trim(),
      userId: auth.currentUser.uid,
      reporterEmail: auth.currentUser.email || "",
      status: "pending",
      createdAt: serverTimestamp()
    });

    $("report-form").reset();
    message("report-message", "Report submitted for review.");
  } catch (error) {
    message("report-message", error.message);
  }
});

function showReports(snapshot) {
  const list = $("reports-list");
  list.replaceChildren();

  $("report-count").textContent =
    `${snapshot.size} reports`;

  if (snapshot.empty) {
    list.textContent = "No reports yet.";
    return;
  }

  snapshot.forEach(doc => {
    const data = doc.data();

    const card = document.createElement("div");
    card.className = "report-card";

    const title = document.createElement("h3");
    title.textContent = data.sourceName || "Water source";

    const location = document.createElement("p");
    location.textContent = "Location: " + data.location;

    const observation = document.createElement("p");
    observation.textContent = "Observation: " + data.observation;

    const status = document.createElement("p");
    status.textContent = "Status: Pending review · Unverified";

    card.append(title, location, observation, status);

    if (data.details) {
      const details = document.createElement("p");
      details.textContent = data.details;
      card.append(details);
    }

    list.append(card);
  });
}

onAuthStateChanged(auth, user => {
  if (unsubscribe) {
    unsubscribe();
    unsubscribe = null;
  }

  if (user) {
    authPanel.classList.add("hidden");
    appPanel.classList.remove("hidden");

    const reportsQuery = query(
      collection(db, "waterReports"),
      orderBy("createdAt", "desc")
    );

    unsubscribe = onSnapshot(
      reportsQuery,
      showReports,
      error => message("report-message", error.message)
    );
  } else {
    authPanel.classList.remove("hidden");
    appPanel.classList.add("hidden");
  }
});

$("year")?.textContent = new Date().getFullYear();

if ("serviceWorker" in navigator &&
    location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("./service-worker.js")
    .catch(console.error);
}
import { auth, db } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import {
  addDoc,
  collection,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const $ = id => document.getElementById(id);

const authPanel = $("auth-panel");
const appPanel = $("app-panel");

let unsubscribe = null;

function message(id, text) {
  $(id).textContent = text;
}

$("auth-form").addEventListener("submit", async e => {
  e.preventDefault();

  try {
    await signInWithEmailAndPassword(
      auth,
      $("email").value.trim(),
      $("password").value
    );
    message("auth-message", "Signed in successfully!");
  } catch (error) {
    message("auth-message", error.message);
  }
});

$("signup-btn").addEventListener("click", async () => {
  try {
    await createUserWithEmailAndPassword(
      auth,
      $("email").value.trim(),
      $("password").value
    );
    message("auth-message", "Account created!");
  } catch (error) {
    message("auth-message", error.message);
  }
});

$("report-form").addEventListener("submit", async e => {
  e.preventDefault();

  if (!auth.currentUser) return;

  try {
    await addDoc(collection(db, "waterReports"), {
      sourceName: $("source-name").value.trim(),
      location: $("source-location").value.trim(),
      observation: $("observation").value,
      details: $("details").value.trim(),
      userId: auth.currentUser.uid,
      reporterEmail: auth.currentUser.email || "",
      status: "pending",
      createdAt: serverTimestamp()
    });

    $("report-form").reset();
    message("report-message", "Report submitted for review.");
  } catch (error) {
    message("report-message", error.message);
  }
});

function showReports(snapshot) {
  const list = $("reports-list");
  list.replaceChildren();

  $("report-count").textContent =
    `${snapshot.size} reports`;

  if (snapshot.empty) {
    list.textContent = "No reports yet.";
    return;
  }

  snapshot.forEach(doc => {
    const data = doc.data();

    const card = document.createElement("div");
    card.className = "report-card";

    const title = document.createElement("h3");
    title.textContent = data.sourceName || "Water source";

    const location = document.createElement("p");
    location.textContent = "Location: " + data.location;

    const observation = document.createElement("p");
    observation.textContent = "Observation: " + data.observation;

    const status = document.createElement("p");
    status.textContent = "Status: Pending review · Unverified";

    card.append(title, location, observation, status);

    if (data.details) {
      const details = document.createElement("p");
      details.textContent = data.details;
      card.append(details);
    }

    list.append(card);
  });
}

onAuthStateChanged(auth, user => {
  if (unsubscribe) {
    unsubscribe();
    unsubscribe = null;
  }

  if (user) {
    authPanel.classList.add("hidden");
    appPanel.classList.remove("hidden");

    const reportsQuery = query(
      collection(db, "waterReports"),
      orderBy("createdAt", "desc")
    );

    unsubscribe = onSnapshot(
      reportsQuery,
      showReports,
      error => message("report-message", error.message)
    );
  } else {
    authPanel.classList.remove("hidden");
    appPanel.classList.add("hidden");
  }
});

$("year")?.textContent = new Date().getFullYear();

if ("serviceWorker" in navigator &&
    location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("./service-worker.js")
    .catch(console.error);
}
