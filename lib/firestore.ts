import { FieldValue, type Firestore } from "firebase-admin/firestore";

export type UserRecord = {
  uid: string;
  email: string;
  createdAt?: unknown;
  lastLoginAt?: unknown;
  role: "user" | "admin";
  source?: "organic" | "course" | "waitlist";
};

export type WaitlistRecord = {
  email: string;
  companyName?: string;
  useCase?: string;
  createdAt?: unknown;
  consent: boolean;
};

export type CourseProgressRecord = {
  uid: string;
  courseSlug: "qr-crash-course";
  lastSection?: string;
  completedSections?: string[];
  updatedAt?: unknown;
};

export async function upsertUserRecord(
  firestore: Firestore,
  input: Pick<UserRecord, "uid" | "email" | "role"> & Partial<Pick<UserRecord, "source">>,
) {
  const ref = firestore.collection("users").doc(input.uid);
  await ref.set(
    {
      uid: input.uid,
      email: input.email,
      role: input.role,
      source: input.source ?? "organic",
      createdAt: FieldValue.serverTimestamp(),
      lastLoginAt: FieldValue.serverTimestamp(),
    },
    { merge: true },
  );
}

export async function addWaitlistRecord(firestore: Firestore, input: WaitlistRecord) {
  await firestore.collection("waitlist").add({
    ...input,
    createdAt: FieldValue.serverTimestamp(),
  });
}

export async function updateCourseProgress(
  firestore: Firestore,
  input: CourseProgressRecord,
) {
  const ref = firestore
    .collection("courseProgress")
    .doc(`${input.uid}_${input.courseSlug}`);

  await ref.set(
    {
      ...input,
      updatedAt: FieldValue.serverTimestamp(),
    },
    { merge: true },
  );
}
